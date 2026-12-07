#Requires -Version 7.0
# Lista as worktrees de ../tmp/executora/ que já podem sair (status vazio e conteúdo inteiro no main)
# e, com -Aplicar, remove uma por uma: tira a junction node_modules como link, confere que o
# node_modules do rpg-system continua, e roda `git worktree remove` sem --force. O ramo fica.
# Para na primeira falha.
#
# Uso, a partir da raiz do rpg-system:
#   pwsh scripts/limpa-worktrees.ps1            # só lista
#   pwsh scripts/limpa-worktrees.ps1 -Aplicar   # remove as que passaram
#   pwsh scripts/limpa-worktrees.ps1 -Manter wt-txt,wt-x   # nunca toca nessas
param([switch]$Aplicar, [string[]]$Manter = @())
$Manter = @($Manter | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
$ErrorActionPreference = 'Stop'
$repo = (git rev-parse --show-toplevel).Trim() -replace '/', '\'
$base = [IO.Path]::GetFullPath((Join-Path $repo '..\tmp\executora'))
$mainTree = (git -C $repo rev-parse 'main^{tree}').Trim()
$astro = Join-Path $repo 'node_modules\astro\package.json'

$wts = @(); $cur = $null
foreach ($l in git -C $repo worktree list --porcelain) {
    if ($l -like 'worktree *') { if ($cur) { $wts += $cur }; $cur = @{ Path = ($l.Substring(9) -replace '/', '\'); Branch = '' } }
    elseif ($l -like 'branch *') { $cur.Branch = $l.Substring(7) -replace '^refs/heads/', '' }
}
if ($cur) { $wts += $cur }
$alvos = $wts | Where-Object { $_.Path.StartsWith("$base\", [StringComparison]::OrdinalIgnoreCase) }
foreach ($m in $Manter) { if (-not ($alvos | Where-Object { (Split-Path $_.Path -Leaf) -eq $m })) { throw "-Manter: nenhuma worktree de ..\tmp\executora se chama '$m'" } }

$prontas = foreach ($w in $alvos) {
    $nome = Split-Path $w.Path -Leaf
    $motivo = if ($nome -in $Manter) { 'na lista -Manter' }
        elseif (-not $w.Branch) { 'HEAD solto' }
        elseif (@(git -C $w.Path status --porcelain --untracked-files=normal | Where-Object { $_ }).Count) { 'alteração pendente' }
        elseif ((git -C $repo merge-tree --write-tree main $w.Branch 2>$null | Select-Object -First 1) -ne $mainTree) { 'conteúdo fora do main' }
        else { '' }
    if ($motivo) { Write-Host ("fica   {0,-28} {1}" -f $nome, $motivo) } else { Write-Host ("sai    {0,-28} ramo {1}" -f $nome, $w.Branch); $w }
}
if (-not $Aplicar) { Write-Host "`n$(@($prontas).Count) podem sair. Nada foi removido (use -Aplicar)."; return }

foreach ($w in $prontas) {
    $links = @(Get-ChildItem $w.Path -Recurse -Force -Attributes ReparsePoint)
    foreach ($l in $links) { if ($l.PSIsContainer) { [IO.Directory]::Delete($l.FullName, $false) } else { [IO.File]::Delete($l.FullName) } }
    if (@(Get-ChildItem $w.Path -Recurse -Force -Attributes ReparsePoint).Count) { throw "sobrou link em $($w.Path)" }
    if (-not (Test-Path $astro)) { throw 'node_modules do rpg-system sumiu: PARE' }
    git -C $repo worktree remove $w.Path
    if ($LASTEXITCODE -ne 0) { throw "git recusou $($w.Path)" }
    if (-not (Test-Path $astro)) { throw 'node_modules do rpg-system sumiu depois do remove: PARE' }
    Write-Host "removida $($w.Path)"
}
