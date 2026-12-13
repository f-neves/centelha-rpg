import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('../', import.meta.url));
const MAPA = path.posix.join('docs', 'MAPA.md');
const INICIO = '<!-- mapa:inicio -->';
const FIM = '<!-- mapa:fim -->';
const CABECALHO = '| caminho | categoria | por quê | consumidores |';
const DIVISOR = '|---|---|---|---|';
const CATEGORIAS = ['RÉGUA + TRABALHO', 'TRABALHO', 'RESTO'];

function lerClassificacoes(documento) {
  const partes = documento.split('\n' + INICIO + '\n');
  const [tabela, rodape, ...resto] = (partes[1] ?? '').split('\n' + FIM + '\n');
  if (partes.length !== 2 || rodape == null || resto.length) {
    throw new Error('O mapa precisa de um único par de marcas mapa:inicio e mapa:fim.');
  }

  const [cabecalho, divisor, ...linhas] = tabela.split('\n');
  if (cabecalho !== CABECALHO || divisor !== DIVISOR) throw new Error('Cabeçalho da tabela inválido.');
  const entradas = new Map();
  for (const linha of linhas) {
    const campos = linha.match(/^\| `([^`]+)` \| ([^|]+) \| (.+?) \| .+ \|$/);
    if (!campos) throw new Error('Linha inválida na tabela: ' + linha);
    const [, nome, categoria, motivo] = campos;
    if (!CATEGORIAS.includes(categoria)) throw new Error('Categoria desconhecida: ' + categoria);
    if (entradas.has(nome)) throw new Error('Classificação repetida: ' + nome);
    entradas.set(nome, { nome, categoria, motivo });
  }

  return { inicio: partes[0], rodape, linhas, entradas };
}

function lerVersionados(viaStdin) {
  const lista = viaStdin
    ? fs.readFileSync(0, 'utf8')
    : execFileSync('git', ['ls-files', '-z'], { cwd: RAIZ, encoding: 'utf8' });
  if (!lista.endsWith('\0')) throw new Error('Esperava a saída de git ls-files -z.');
  const caminhos = [...new Set(lista.split('\0').filter(Boolean))].sort();
  for (const arquivo of caminhos) {
    const partes = arquivo.split('/');
    if (path.isAbsolute(arquivo) || arquivo.includes('\\') || partes.some((parte) => !parte || parte === '.' || parte === '..')) {
      throw new Error('Caminho inválido na lista do Git: ' + arquivo);
    }
  }
  return caminhos;
}

function consumidoresDe(arquivos, nomes) {
  const consumidores = new Map(nomes.map((nome) => [nome, []]));
  const amostra = Buffer.alloc(8192);
  for (const arquivo of arquivos) {
    if (arquivo === MAPA) continue;
    const caminho = path.join(RAIZ, arquivo);
    if (!fs.lstatSync(caminho).isFile()) continue;
    const fd = fs.openSync(caminho, 'r');
    try {
      const lidos = fs.readSync(fd, amostra, 0, amostra.length, 0);
      if (amostra.subarray(0, lidos).includes(0)) continue;
      const texto = fs.readFileSync(fd, 'utf8');
      for (const nome of nomes) {
        if (arquivo === nome || (nome.endsWith('/') && arquivo.startsWith(nome))) continue;
        if (texto.includes(nome)) consumidores.get(nome).push(arquivo);
      }
    } finally {
      fs.closeSync(fd);
    }
  }
  return consumidores;
}

function rodar() {
  const args = process.argv.slice(2);
  if (args.some((arg) => arg !== '--check' && arg !== '--stdin')) {
    throw new Error('Uso: node scripts/mapa.mjs [--check] [--stdin]');
  }

  const caminhoMapa = path.join(RAIZ, MAPA);
  const documento = fs.readFileSync(caminhoMapa, 'utf8');
  const { inicio, rodape, linhas, entradas } = lerClassificacoes(documento);
  const arquivos = lerVersionados(args.includes('--stdin'));
  const nomes = [...new Set(arquivos.map((arquivo) => {
    const barra = arquivo.indexOf('/');
    return barra === -1 ? arquivo : arquivo.slice(0, barra + 1);
  }))].sort();
  const nomesVersionados = new Set(nomes);
  const semClasse = nomes.filter((nome) => !entradas.has(nome));
  const foraDoGit = [...entradas.keys()].filter((nome) => !nomesVersionados.has(nome));
  if (semClasse.length || foraDoGit.length) {
    for (const nome of semClasse) console.error('Sem classificação: ' + nome);
    for (const nome of foraDoGit) console.error('Classificação sem entrada versionada: ' + nome);
    return 1;
  }

  const consumidores = consumidoresDe(arquivos, nomes);
  const ordenados = CATEGORIAS.flatMap((categoria) => nomes.filter((nome) => entradas.get(nome).categoria === categoria));
  const linhaDe = (nome) => {
    const { categoria, motivo } = entradas.get(nome);
    const citacoes = consumidores.get(nome);
    const exemplos = citacoes.slice(0, 3).map((arquivo) => '`' + arquivo + '`').join(', ');
    const fontes = citacoes.length ? citacoes.length + ' (' + exemplos + ')' : '0';
    return '| `' + nome + '` | ' + categoria + ' | ' + motivo + ' | ' + fontes + ' |';
  };
  const geradas = ordenados.map(linhaDe);
  const novas = [inicio, INICIO, CABECALHO, DIVISOR, ...geradas, FIM, rodape].join('\n');
  const divergentes = ordenados.filter((nome, i) => linhas[i] !== geradas[i]);

  if (args.includes('--check')) {
    if (novas !== documento) {
      console.error('Mapa desatualizado (' + (ordenados.length - divergentes.length) + ' de ' + ordenados.length + ' entradas conferem).');
      for (const nome of divergentes) console.error('Linha desatualizada: ' + nome);
      return 1;
    }
    console.log(MAPA + ': ' + ordenados.length + ' entradas conferem.');
    return 0;
  }

  if (novas !== documento) fs.writeFileSync(caminhoMapa, novas);
  console.log(MAPA + ': ' + ordenados.length + ' entradas atualizadas.');
  return 0;
}

try {
  process.exitCode = rodar();
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
}
