// Gera a capa de cada artigo (1200x630, JPG): serve de capa no blog, miniatura no WhatsApp e imagem pro Google.
// Uso:
//   node scripts/gerar-capas.mjs --saida public/capas src/content/blog/*.md
//   node scripts/gerar-capas.mjs --padrao public/og-padrao.jpg
// A frase grande da capa é o termo principal: o seoTitle até os dois-pontos (ou o título, se não houver).
// Precisa do Playwright com o Chrome (na Ratoeira já vem instalado).
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// fontes embutidas: página montada com setContent não carrega arquivo local
const fonte = (f) => 'data:font/woff2;base64,' + readFileSync(join(RAIZ, 'src/assets/fonts', f)).toString('base64');

function frontmatter(texto) {
  const m = texto.match(/^---\n([\s\S]*?)\n---/);
  const d = {};
  if (m) for (const linha of m[1].split('\n')) {
    const k = linha.match(/^(\w+):\s*"?(.*?)"?\s*$/);
    if (k) d[k[1]] = k[2];
  }
  return d;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function html({ rotulo, frase, rodape }) {
  const tam = frase.length > 40 ? 64 : frase.length > 26 ? 74 : 88;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:DMSerif;src:url(${fonte('dm-serif-display-latin-400-normal.woff2')})}
@font-face{font-family:Mont;font-weight:600;src:url(${fonte('montserrat-latin-600-normal.woff2')})}
@font-face{font-family:Mont;font-weight:700;src:url(${fonte('montserrat-latin-700-normal.woff2')})}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px}
body{position:relative;overflow:hidden;color:#fcfffd;font-family:Mont,sans-serif;
  background:radial-gradient(900px 520px at 88% 8%,#1d1660 0%,rgba(29,22,96,0) 70%),#07012b}
.moldura{position:absolute;inset:34px;border:1px solid rgba(252,255,253,.14);border-radius:4px}
.secao{position:absolute;right:56px;top:-70px;font-family:DMSerif,serif;font-size:600px;line-height:1;color:rgba(252,255,253,.05)}
.conteudo{position:absolute;inset:78px 92px 74px;display:flex;flex-direction:column}
.rotulo{display:flex;align-items:center;gap:16px;font-weight:700;font-size:21px;letter-spacing:.2em;text-transform:uppercase;color:#bdb8dc}
.rotulo::before{content:'';width:46px;height:2px;background:#bdb8dc}
.frase{margin:auto 0;max-width:900px;font-family:DMSerif,serif;font-size:${tam}px;line-height:1.06;letter-spacing:-.01em}
.pe{display:flex;align-items:flex-end;justify-content:space-between}
.marca b{display:block;font-family:DMSerif,serif;font-weight:400;font-size:36px;line-height:1}
.marca small{display:block;margin-top:8px;font-weight:600;font-size:13px;letter-spacing:.34em;text-transform:uppercase;color:#a3aaa9}
.rodape{font-weight:600;font-size:18px;color:#bdb8dc}
</style></head><body><div class="moldura"></div><div class="secao">§</div>
<div class="conteudo"><div class="rotulo">${esc(rotulo)}</div><div class="frase">${esc(frase)}</div>
<div class="pe"><div class="marca"><b>Godoy Marquesini</b><small>Advocacia</small></div><div class="rodape">${esc(rodape)}</div></div></div>
</body></html>`;
}

const args = process.argv.slice(2);
const trabalhos = [];
const iPadrao = args.indexOf('--padrao');
if (iPadrao >= 0) {
  trabalhos.push({ saida: args[iPadrao + 1], rotulo: 'Bauru/SP · atendimento em todo o Brasil',
    frase: 'Advocacia trabalhista, previdenciária e cível', rodape: 'godoymarquesini.com.br' });
} else {
  const iSaida = args.indexOf('--saida');
  if (iSaida < 0) { console.error('Uso: --saida <pasta> arquivos.md  |  --padrao <arquivo.jpg>'); process.exit(1); }
  const pasta = args[iSaida + 1];
  for (const arq of args.filter((a, i) => i !== iSaida && i !== iSaida + 1)) {
    const d = frontmatter(readFileSync(arq, 'utf8'));
    const frase = (d.seoTitle || d.titulo || '').split(':')[0].split('|')[0].trim();
    trabalhos.push({ saida: join(pasta, basename(arq, '.md') + '.jpg'), rotulo: d.categoria || 'Artigo',
      frase, rodape: 'Entenda seus direitos' });
  }
}

const navegador = await chromium.launch({ channel: 'chrome' });
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
for (const t of trabalhos) {
  mkdirSync(dirname(t.saida), { recursive: true });
  await pagina.setContent(html(t), { waitUntil: 'load' });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: t.saida, type: 'jpeg', quality: 86 });
  console.log(t.saida, '·', t.frase);
}
await navegador.close();
