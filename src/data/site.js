import { areas } from './areas.js';
export const site = {
  nome: 'Godoy Marquesini Advocacia',
  whatsapp: '5514997789631',
  whatsappVisivel: '(14) 99778-9631',
  horario: 'Seg a sex · 9h às 11h30 e 13h30 às 17h',
  horarioCurto: 'Seg a sex · 9h às 17h',
  observacaoHorario: 'Atendimento com hora marcada',
  cidade: 'Bauru/SP',
  oab: 'OAB/SP 155.874',
  // o rodapé leva a inscrição da SOCIEDADE, não a pessoal da Dra. Viviane
  oabSociedade: 'OAB/SP 52.232',
  razaoSocial: 'Viviane Colacino de Godoy Marquesini Sociedade Individual de Advocacia',
  fundacao: 2016,
  anosDeAdvocacia: 28,
  estados: 18,
  endereco: 'Rua Paes Leme, 8-22, Sala 4',
  cep: '17013-180',
  // PENDENTE: a cliente quer um e-mail corporativo no domínio novo.
  // Enquanto não existe, usamos o pessoal que ela informou.
  email: 'vivianecolacino@hotmail.com',
  redes: [
    { nome: 'Instagram', url: 'https://www.instagram.com/vivianecolacino/' },
    { nome: 'Facebook', url: 'https://www.facebook.com/godoymarquesini/' },
    { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/viviane-colacino-de-godoy-marquesini-401450122/' },
    { nome: 'YouTube', url: 'https://www.youtube.com/channel/UCLEDl43PhzF9mncR0ab9bRw/videos' },
  ],
};

export const enderecoCompleto = `${site.endereco} · ${site.cidade} · CEP ${site.cep}`;

// Prefixa qualquer caminho interno com o base do ambiente (/ na Vercel,
// /godoy-marquesini/ no GitHub Pages). Sem isso os links quebram no Pages.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (caminho = '/') => (caminho === '/' ? `${BASE}/` : `${BASE}${caminho}`);

// mensagem pronta do WhatsApp nas outras páginas: diz por qual página a pessoa veio
const fimZap = ', no site, e gostaria de conversar sobre o meu caso.';
export const zapPagina = (pathname = '/') => {
  const p = pathname.slice(BASE.length).replace(/\/$/, '') || '/';
  if (p.startsWith('/areas/')) {
    const area = areas.find((a) => a.slug === p.slice(7));
    if (area) return `Olá! Vim pela página de ${area.nome}${fimZap}`;
  }
  const paginas = {
    '/areas': 'Olá! Vim pela página de áreas de atuação',
    '/o-escritorio': 'Olá! Vim pela página do escritório',
    '/equipe': 'Olá! Vim pela página da equipe',
    '/contato': 'Olá! Vim pela página de contato',
    '/blog': 'Olá! Vim pela página de artigos',
  };
  const chave = p.startsWith('/blog/pagina') ? '/blog' : p;
  return paginas[chave] ? paginas[chave] + fimZap : 'Olá! Vim pelo site da Godoy Marquesini e gostaria de conversar sobre o meu caso.';
};

// mensagem do WhatsApp nas páginas de artigo: diz de qual artigo a pessoa veio
export const zapArtigo = ({ tema, titulo }) =>
  tema
    ? `Olá! Vim pelo artigo sobre ${tema}, no site, e gostaria de conversar sobre o meu caso.`
    : `Olá! Vim pelo artigo "${titulo}", no site, e gostaria de conversar sobre o meu caso.`;

export const zap = (texto) =>
  `https://wa.me/${site.whatsapp}` + (texto ? `?text=${encodeURIComponent(texto)}` : '');

export const menu = [
  { href: u('/areas'), label: 'Áreas de atuação' },
  { href: u('/o-escritorio'), label: 'O escritório' },
  { href: u('/equipe'), label: 'Equipe' },
  { href: u('/blog'), label: 'Artigos' },
  { href: u('/contato'), label: 'Contato' },
];
