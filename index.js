
const STORE_LABEL = { 'mercado-livre': 'Mercado Livre', 'tiktok-shop': 'TikTok Shop' };
const CAT_LABEL = { brinquedos: 'Brinquedos', roupas: 'Roupas & acessórios' };

const PRODUCTS = [
  { slug: 'bolinha-interativa-com-guizo', name: 'Bolinha Interativa com Guizo', cat: 'brinquedos', store: 'mercado-livre', price: 'R$ 29,90', url: 'https://www.mercadolivre.com.br/', desc: 'A clássica que nunca falha: textura emborrachada que não marca o piso e guizo que prende a atenção de cães de todos os portes.', emoji: '🎾', featured: true, tags: ['cães', 'busca', 'indoor'] },
  { slug: 'mordedor-de-corda-trancada', name: 'Mordedor de Corda Trançada', cat: 'brinquedos', store: 'mercado-livre', price: 'R$ 39,90', url: 'https://www.mercadolivre.com.br/', desc: 'Algodão trançado resistente, ótimo para cabo de guerra e para ajudar na limpeza natural dos dentes.', emoji: '🪢', featured: true, tags: ['cães', 'mordedores', 'saúde bucal'] },
  { slug: 'varinha-com-penas-para-gatos', name: 'Varinha com Penas para Gatos', cat: 'brinquedos', store: 'tiktok-shop', price: 'R$ 24,90', url: 'https://shop.tiktok.com/', desc: 'Varinha com penas naturais e guizo na ponta. O brinquedo que mais funciona para gastar energia de gato indoor em poucos minutos.', emoji: '🪶', featured: true, tags: ['gatos', 'caça', 'interativo'] },
  { slug: 'tapete-olfativo-snuffle', name: 'Tapete Olfativo Snuffle', cat: 'brinquedos', store: 'tiktok-shop', price: 'R$ 59,90', url: 'https://shop.tiktok.com/', desc: 'Estimulação mental de verdade: esconda petiscos entre as tiras de feltro e veja o cão trabalhar o faro por 20 minutos.', emoji: '🐽', featured: true, tags: ['cães', 'cognitivo', 'petiscos'] },
  { slug: 'peitoral-antipuxao-refletivo', name: 'Peitoral Antipuxão Refletivo', cat: 'roupas', store: 'mercado-livre', price: 'R$ 69,90', url: 'https://www.mercadolivre.com.br/', desc: 'Distribui a força no peito em vez do pescoço, com faixas refletivas para passeios noturnos mais seguros.', emoji: '🦮', featured: true, tags: ['cães', 'passeio', 'segurança'] },
  { slug: 'moletom-com-capuz-para-pets', name: 'Moletom com Capuz para Pets', cat: 'roupas', store: 'tiktok-shop', price: 'R$ 49,90', url: 'https://shop.tiktok.com/', desc: 'Malha flanelada macia com abertura para peitoral. Aquece sem apertar e não atrapalha o xixi.', emoji: '🧥', tags: ['cães', 'gatos', 'inverno'] },
  { slug: 'vestido-tutu-para-cadelas', name: 'Vestido Tutu para Cadelas', cat: 'roupas', store: 'tiktok-shop', price: 'R$ 44,90', url: 'https://shop.tiktok.com/', desc: 'Saia de tule leve com forro de algodão. Perfeito para fotos, festas e datas comemorativas.', emoji: '👗', tags: ['cães', 'festa', 'fotos'] },
  { slug: 'capa-de-chuva-impermeavel', name: 'Capa de Chuva Impermeável', cat: 'roupas', store: 'mercado-livre', price: 'R$ 79,90', url: 'https://www.mercadolivre.com.br/', desc: 'Nylon impermeável com capuz e elástico nas patas. Mantém o pet seco e evita aquele cheiro de pelo molhado.', emoji: '🌧️', tags: ['cães', 'chuva', 'passeio'] }
];

const ARTICLES = [
  {
    slug: 'brinquedos-que-gastam-energia-do-cao',
    title: '5 brinquedos que gastam a energia do seu cão em 15 minutos',
    excerpt: 'Nem todo passeio longo resolve. Estes brinquedos trabalham o faro e o cérebro — e cansam mais que uma hora de correria.',
    category: 'Brinquedos', date: '18 de nov. de 2026', reading: '5 min', emoji: '🐕',
    related: ['tapete-olfativo-snuffle', 'bolinha-interativa-com-guizo', 'mordedor-de-corda-trancada'],
    blocks: [
      { t: 'p', text: 'Cansaço físico e cansaço mental são coisas diferentes. Um cão que corre muito mas não usa o faro costuma continuar agitado dentro de casa — e é aí que aparecem os móveis roídos e o latido sem motivo.' },
      { t: 'h', text: '1. Tapete olfativo (snuffle mat)' },
      { t: 'p', text: 'Espalhe o petisco entre as tiras de feltro e deixe o cão farejar. Quinze minutos de busca equivalem, em gasto de energia, a um passeio bem mais longo. É o brinquedo com melhor custo-benefício para dias de chuva.' },
      { t: 'h', text: '2. Bolinha com guizo' },
      { t: 'p', text: 'Simples, barata e eficaz. Prefira as de borracha natural, que quicam de forma imprevisível e mantêm o interesse por mais tempo. Evite as de plástico rígido: racham e soltam lascas.' },
      { t: 'h', text: '3. Mordedor de corda' },
      { t: 'p', text: 'Serve para cabo de guerra (com você comandando o ritmo) e para o cão morder sozinho. O atrito da corda ajuda a remover tártaro de forma natural.' },
      { t: 'h', text: '4. Brinquedos recheáveis' },
      { t: 'p', text: 'Congele pasta de amendoim sem açúcar ou patê próprio para cães dentro do brinquedo. O trabalho de lamber e esperar derreter ocupa o cão por muito tempo.' },
      { t: 'h', text: '5. Bolinha dispensadora de ração' },
      { t: 'p', text: 'Trocar uma refeição do pote por uma bolinha que solta ração transforma a comida em um jogo. Comece fácil, com o furo maior, e vá dificultando.' },
      { t: 'quote', text: 'Regra prática: 10 minutos de faro cansam mais que 30 minutos de corrida sem desafio.' },
      { t: 'h', text: 'Como introduzir sem estresse' },
      { t: 'list', items: ['Apresente um brinquedo por vez, sempre com você por perto.', 'Comece com o nível mais fácil — sucesso rápido mantém o interesse.', 'Recolha os brinquedos depois da brincadeira: novidade é o que mantém a graça.', 'Supervisione mordedores e descarte qualquer peça que comece a soltar pedaços.'] }
    ]
  },
  {
    slug: 'como-escolher-roupa-para-pet-no-frio',
    title: 'Como escolher a roupa certa para o seu pet no frio',
    excerpt: 'Nem todo cão precisa de casaco — e os que precisam têm medidas específicas. Veja como medir, o que evitar e quando a roupa é realmente necessária.',
    category: 'Roupas', date: '10 de nov. de 2026', reading: '6 min', emoji: '🧣',
    related: ['moletom-com-capuz-para-pets', 'capa-de-chuva-impermeavel', 'peitoral-antipuxao-refletivo'],
    blocks: [
      { t: 'p', text: 'Roupa para pet não é só charme. Para filhotes, idosos e raças de pelo curto, uma camada extra faz diferença real no conforto — principalmente em casas sem aquecimento e em passeios de manhã cedo.' },
      { t: 'h', text: 'Quem realmente precisa' },
      { t: 'list', items: ['Raças de pelo curto e sem subpelo (pinscher, chihuahua, whippet, gato de pelo curto).', 'Filhotes e pets idosos, que regulam temperatura com mais dificuldade.', 'Pets com pouco peso corporal ou com doenças que afetam a circulação.'] },
      { t: 'p', text: 'Cães de raças nórdicas, com subpelo denso, costumam passar calor com roupa. Se o pet fica ofegante, se coça ou tenta tirar a peça, ela não é necessária.' },
      { t: 'h', text: 'Como medir em 3 passos' },
      { t: 'list', items: ['Comprimento: da base do pescoço até o início da cauda.', 'Tórax: a circunferência na parte mais larga, atrás das patas dianteiras.', 'Pescoço: a volta do pescoço, deixando dois dedos de folga.'] },
      { t: 'p', text: 'Meça com o pet em pé e sempre some 2 cm de folga. Entre dois tamanhos, escolha o maior — roupa apertada restringe o movimento e esquenta demais.' },
      { t: 'h', text: 'O que evitar' },
      { t: 'list', items: ['Botões, laços e pompons que possam ser arrancados e engolidos.', 'Tecidos sintéticos que não respiram e provocam coceira.', 'Peças que cobrem os olhos ou apertam o pescoço.'] },
      { t: 'quote', text: 'A melhor roupa é a que o pet esquece que está usando: ele anda, senta, deita e faz xixi normalmente.' },
      { t: 'h', text: 'Cuidados de higiene' },
      { t: 'p', text: 'Lave as peças a cada 3 ou 4 usos, com sabão neutro e sem amaciante. Resíduos de produto na pele do pet são uma causa comum de dermatite.' }
    ]
  },
  {
    slug: 'brinquedos-para-gatos-o-que-funciona',
    title: 'Brinquedos para gatos: o que realmente funciona',
    excerpt: 'Gato ignora brinquedo caro e se apaixona por uma caixa de papelão. Entenda a lógica da caça e escolha melhor.',
    category: 'Brinquedos', date: '29 de out. de 2026', reading: '4 min', emoji: '🐈',
    related: ['varinha-com-penas-para-gatos', 'tapete-olfativo-snuffle', 'bolinha-interativa-com-guizo'],
    blocks: [
      { t: 'p', text: 'Gatos não brincam por diversão: brincam para simular caça. Um brinquedo bom imita o movimento de uma presa — imprevisível, rápido, com pausas.' },
      { t: 'h', text: 'Varinha com penas: o melhor investimento' },
      { t: 'p', text: 'É o brinquedo que mais se aproxima de uma caça real. Movimente como um pássaro ferido: puxões curtos, pausas, mudanças de direção. Dez minutos por dia, sempre terminando com a captura da pena, resolvem boa parte da agressividade por tédio.' },
      { t: 'h', text: 'O que costuma falhar' },
      { t: 'list', items: ['Bolinhas paradas no chão — sem movimento, não há presa.', 'Brinquedos com guizo alto: assustam mais do que atraem.', 'Pontas de linha soltas: risco de ingestão e obstrução.', 'Deixar a varinha à disposição o dia inteiro: perde o fator novidade.'] },
      { t: 'h', text: 'Rotina que funciona' },
      { t: 'list', items: ['Duas sessões curtas por dia, de manhã e antes de dormir.', 'Termine sempre com uma recompensa (petisco ou refeição).', 'Guarde os brinquedos em um lugar fechado e alterne a cada semana.', 'Deixe um brinquedo solitário por vez — bolinha, ratinho ou túnel.'] },
      { t: 'quote', text: 'Gato que caça todos os dias arranha menos o sofá e dorme melhor à noite.' }
    ]
  }
];

const CSS = [
  ':root{--cream:#fff8f0;--cream-deep:#fdeede;--ink:#2b2118;--ink-soft:#6b5c4d;--coral:#ff7a59;--coral-dark:#e85f3d;--teal:#2f9e8f;--yellow:#ffc94d;--white:#fff;--line:#ecdcc9;--radius:18px;--shadow:0 10px 30px rgba(43,33,24,.08);--shadow-hover:0 18px 40px rgba(43,33,24,.14);--font-body:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif;--font-display:"Fraunces",Georgia,serif}',
  '*{box-sizing:border-box}',
  'body{margin:0;background:var(--cream);color:var(--ink);font-family:var(--font-body);font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}',
  'img{max-width:100%;display:block}a{color:inherit;text-decoration:none}',
  'h1,h2,h3{font-family:var(--font-display);line-height:1.15;letter-spacing:-.01em;margin:0}',
  '.container{width:100%;max-width:1120px;margin:0 auto;padding:0 20px}',
  '.site-header{position:sticky;top:0;z-index:20;background:rgba(255,248,240,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}',
  '.header-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;height:68px}',
  '.brand{display:inline-flex;align-items:center;gap:10px;font-family:var(--font-display);font-size:1.3rem;font-weight:700}',
  '.brand-mark{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:var(--coral);font-size:1.1rem}',
  '.brand-text em{color:var(--coral);font-style:normal}',
  '.nav{display:flex;gap:6px;font-weight:600;font-size:.95rem}',
  '.nav a{padding:8px 14px;border-radius:999px;color:var(--ink-soft);transition:background .15s,color .15s}',
  '.nav a:hover{background:var(--cream-deep);color:var(--ink)}',
  '.nav a.active{background:var(--ink);color:var(--cream)}',
  '.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 20px;border-radius:999px;font-weight:600;font-size:.95rem;border:2px solid transparent;cursor:pointer;transition:transform .15s,background .15s}',
  '.btn:hover{transform:translateY(-1px)}',
  '.btn-primary{background:var(--coral);color:#fff;box-shadow:0 8px 20px rgba(255,122,89,.35)}',
  '.btn-primary:hover{background:var(--coral-dark)}',
  '.btn-ghost{border-color:var(--ink);color:var(--ink)}',
  '.btn-ghost:hover{background:var(--ink);color:var(--cream)}',
  '.btn-buy{background:var(--ink);color:var(--cream);padding:9px 16px;font-size:.85rem}',
  '.btn-buy:hover{background:var(--teal)}',
  '.hero{padding:64px 0 48px;background:radial-gradient(circle at 85% 15%,rgba(255,201,77,.35),transparent 45%),radial-gradient(circle at 10% 80%,rgba(47,158,143,.18),transparent 45%)}',
  '.hero-inner{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center}',
  '.eyebrow{display:inline-block;padding:6px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:.8rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-soft);margin-bottom:18px}',
  '.hero h1{font-size:clamp(2.1rem,4.6vw,3.4rem);margin-bottom:18px}',
  '.hero h1 span{color:var(--coral)}',
  '.lead{font-size:1.08rem;color:var(--ink-soft);max-width:46ch;margin:0 0 28px}',
  '.hero-actions{display:flex;flex-wrap:wrap;gap:12px}',
  '.hero-art{position:relative;display:grid;place-items:center;aspect-ratio:1/1;border-radius:32px;background:#fff;border:1px solid var(--line);box-shadow:var(--shadow);font-size:clamp(5rem,12vw,8rem)}',
  '.float{position:absolute;display:grid;place-items:center;width:64px;height:64px;border-radius:20px;background:var(--cream-deep);font-size:1.8rem;box-shadow:var(--shadow)}',
  '.float.one{top:18px;left:18px;transform:rotate(-8deg)}',
  '.float.two{bottom:22px;right:20px;transform:rotate(6deg)}',
  '.section{padding:56px 0}',
  '.section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:28px;flex-wrap:wrap}',
  '.section-head h2{font-size:clamp(1.6rem,3vw,2.1rem)}',
  '.section-head p{margin:6px 0 0;color:var(--ink-soft)}',
  '.section-alt{background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
  '.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:24px}',
  '.product-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;transition:transform .18s,box-shadow .18s}',
  '.product-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}',
  '.product-media{position:relative;display:grid;place-items:center;aspect-ratio:4/3;background:linear-gradient(135deg,var(--cream-deep),#fff3e4);font-size:3.4rem}',
  '.product-media img{width:100%;height:100%;object-fit:cover}',
  '.store-badge{position:absolute;top:12px;left:12px;padding:5px 11px;border-radius:999px;font-size:.7rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:#fff}',
  '.store-mercado-livre{background:#2d3277}',
  '.store-tiktok-shop{background:#111}',
  '.product-body{display:flex;flex-direction:column;gap:8px;padding:18px;flex:1}',
  '.product-category{margin:0;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--teal)}',
  '.product-name{font-size:1.12rem}',
  '.product-name a:hover{color:var(--coral)}',
  '.product-desc{margin:0;font-size:.9rem;color:var(--ink-soft);flex:1}',
  '.product-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px;padding-top:14px;border-top:1px dashed var(--line)}',
  '.product-price{font-family:var(--font-display);font-size:1.15rem;font-weight:700}',
  '.article-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}',
  '.article-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;transition:transform .18s,box-shadow .18s}',
  '.article-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-hover)}',
  '.article-media{display:grid;place-items:center;aspect-ratio:16/9;background:linear-gradient(135deg,#ffe9d6,#e6f5f2);font-size:3rem}',
  '.article-body{display:flex;flex-direction:column;gap:10px;padding:20px;flex:1}',
  '.article-meta{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:0;font-size:.78rem;color:var(--ink-soft)}',
  '.pill{padding:4px 10px;border-radius:999px;background:var(--cream-deep);color:var(--ink);font-weight:600}',
  '.article-title{font-size:1.22rem}',
  '.article-title a:hover{color:var(--coral)}',
  '.article-excerpt{margin:0;font-size:.92rem;color:var(--ink-soft);flex:1}',
  '.link-arrow{font-weight:600;font-size:.9rem;color:var(--coral)}',
  '.link-arrow:hover{text-decoration:underline}',
  '.affiliate-banner{display:flex;align-items:flex-start;gap:14px;padding:16px 20px;border-radius:var(--radius);background:var(--cream-deep);border:1px dashed #e2c9a8;font-size:.9rem;color:var(--ink-soft)}',
  '.affiliate-banner p{margin:0}',
  '.affiliate-banner span{font-size:1.3rem}',
  '.affiliate-note{font-size:.82rem;color:var(--ink-soft);font-style:italic;margin:24px 0 0}',
  '.filters{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:32px}',
  '.filters a{padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:#fff;font-weight:600;font-size:.9rem;color:var(--ink-soft)}',
  '.filters a:hover{border-color:var(--ink);color:var(--ink)}',
  '.filters a.active{background:var(--ink);border-color:var(--ink);color:var(--cream)}',
  '.page-head{padding:52px 0 8px}',
  '.page-head h1{font-size:clamp(1.9rem,4vw,2.8rem);margin-bottom:12px}',
  '.page-head p{margin:0;color:var(--ink-soft);max-width:62ch}',
  '.product-detail{display:grid;grid-template-columns:1fr 1fr;gap:44px;padding:48px 0;align-items:start}',
  '.product-detail-media{display:grid;place-items:center;aspect-ratio:1/1;border-radius:28px;background:linear-gradient(135deg,var(--cream-deep),#fff3e4);border:1px solid var(--line);font-size:7rem;overflow:hidden}',
  '.product-detail-media img{width:100%;height:100%;object-fit:cover}',
  '.product-detail h1{font-size:clamp(1.7rem,3.4vw,2.4rem);margin:10px 0 14px}',
  '.price-tag{font-family:var(--font-display);font-size:2rem;font-weight:700;margin:0 0 20px}',
  '.tag-list{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 0;padding:0;list-style:none}',
  '.tag-list li{padding:5px 12px;border-radius:999px;background:var(--cream-deep);font-size:.8rem;color:var(--ink-soft)}',
  '.article-page{padding:44px 0 64px}',
  '.article-header{max-width:760px;margin:0 auto 36px}',
  '.article-header h1{font-size:clamp(1.9rem,4vw,2.9rem);margin:14px 0 16px}',
  '.article-header .article-excerpt{font-size:1.05rem}',
  '.prose{max-width:720px;margin:0 auto;font-size:1.05rem}',
  '.prose h2{font-size:1.5rem;margin:40px 0 14px}',
  '.prose p{margin:0 0 18px;color:#3c3128}',
  '.prose ul{margin:0 0 22px;padding-left:22px;color:#3c3128}',
  '.prose li{margin-bottom:8px}',
  '.prose blockquote{margin:28px 0;padding:18px 24px;border-left:4px solid var(--coral);background:#fff;border-radius:0 14px 14px 0;font-family:var(--font-display);font-size:1.15rem}',
  '.related{margin-top:64px;padding-top:40px;border-top:1px solid var(--line)}',
  '.related h2{font-size:1.5rem;margin-bottom:8px}',
  '.related > p{color:var(--ink-soft);margin:0 0 26px}',
  '.site-footer{margin-top:40px;padding:48px 0 28px;background:var(--ink);color:#f3e7da}',
  '.footer-inner{display:flex;justify-content:space-between;gap:32px;flex-wrap:wrap}',
  '.footer-brand{font-family:var(--font-display);font-size:1.25rem;font-weight:700;margin:0 0 6px}',
  '.footer-text{margin:0;color:#bfae9d;font-size:.9rem}',
  '.footer-links{display:flex;flex-direction:column;gap:8px;font-size:.92rem}',
  '.footer-links a:hover{color:var(--yellow)}',
  '.footer-legal{margin-top:32px;padding-top:20px;border-top:1px solid rgba(255,255,255,.12);font-size:.78rem;color:#a89787}',
  '.error-page{padding:90px 20px;text-align:center}',
  '.error-page h1{font-size:2rem;margin-bottom:10px}',
  '.error-page p{color:var(--ink-soft);margin-bottom:24px}',
  '@media(max-width:860px){.hero-inner,.product-detail{grid-template-columns:1fr;gap:32px}.hero{padding:40px 0 32px}.hero-art{max-width:320px;margin:0 auto}.header-inner{height:auto;padding-top:12px;padding-bottom:12px;flex-wrap:wrap}.nav{width:100%;justify-content:space-between}.nav a{flex:1;text-align:center}}'
].join('');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function bySlug(list, slug) {
  for (var i = 0; i < list.length; i++) { if (list[i].slug === slug) return list[i]; }
  return null;
}

function header(active) {
  function link(href, label, key) {
    return '<a href="' + href + '"' + (active === key ? ' class="active"' : '') + '>' + label + '</a>';
  }
  return '<header class="site-header"><div class="container header-inner">' +
    '<a href="/" class="brand"><span class="brand-mark" aria-hidden="true">🐾</span><span class="brand-text">Patinha <em>&amp;</em> Cia</span></a>' +
    '<nav class="nav" aria-label="Navegação principal">' +
    link('/produtos', 'Produtos', 'produtos') +
    link('/blog', 'Artigos', 'blog') +
    link('/sobre', 'Sobre', 'sobre') +
    '</nav></div></header>';
}

function footer() {
  return '<footer class="site-footer"><div class="container footer-inner"><div>' +
    '<p class="footer-brand">🐾 Patinha &amp; Cia</p>' +
    '<p class="footer-text">Guias honestos de brinquedos e roupas para cães e gatos.</p></div>' +
    '<div class="footer-links"><a href="/produtos">Produtos</a><a href="/blog">Artigos</a><a href="/sobre">Sobre &amp; divulgação</a></div></div>' +
    '<p class="footer-legal container">Participamos de programas de afiliados do Mercado Livre e do TikTok Shop. Podemos receber comissão por compras feitas pelos nossos links.</p></footer>';
}

function layout(o) {
  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + esc(o.title) + '</title>' +
    '<meta name="description" content="' + esc(o.description) + '">' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&amp;family=Inter:wght@400;500;600;700&amp;display=swap">' +
    '<style>' + CSS + '</style></head><body>' +
    header(o.active) + o.body + footer() + '</body></html>';
}

function disclosure(compact) {
  return '<aside class="affiliate-banner"><span aria-hidden="true">🤝</span><p><strong> indicamos produtos do Mercado Livre e do TikTok Shop.</p></aside>';
}

function card(p) {
  var media = p.image
    ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">'
    : '<span aria-hidden="true">' + p.emoji + '</span>';
  return '<article class="product-card">' +
    '<a href="/produtos/' + p.slug + '" class="product-media" aria-label="' + esc(p.name) + '">' + media +
    '<span class="store-badge store-' + p.store + '">' + STORE_LABEL[p.store] + '</span></a>' +
    '<div class="product-body">' +
    '<p class="product-category">' + esc(CAT_LABEL[p.cat]) + '</p>' +
    '<h3 class="product-name"><a href="/produtos/' + p.slug + '">' + esc(p.name) + '</a></h3>' +
    '<p class="product-desc">' + esc(p.desc) + '</p>' +
    '<div class="product-footer"><span class="product-price">' + esc(p.price) + '</span>' +
    '<a class="btn btn-buy" href="' + esc(p.url) + '" target="_blank" rel="sponsored nofollow noopener noreferrer">Ver oferta ↗</a></div>' +
    '</div></article>';
}

function grid(list) {
  if (!list.length) return '<p style="padding:40px 0;color:var(--ink-soft)">Nenhum produto encontrado nesta categoria.</p>';
  return '<div class="product-grid">' + list.map(card).join('') + '</div>';
}

function articleCard(a) {
  return '<article class="article-card">' +
    '<a href="/blog/' + a.slug + '" class="article-media" aria-label="' + esc(a.title) + '"><span aria-hidden="true">' + a.emoji + '</span></a>' +
    '<div class="article-body">' +
    '<p class="article-meta"><span class="pill">' + esc(a.category) + '</span><span>' + a.date + ' · ' + a.reading + ' de leitura</span></p>' +
    '<h3 class="article-title"><a href="/blog/' + a.slug + '">' + esc(a.title) + '</a></h3>' +
    '<p class="article-excerpt">' + esc(a.excerpt) + '</p>' +
    '<a href="/blog/' + a.slug + '" class="link-arrow">Ler artigo →</a>' +
    '</div></article>';
}

function home() {
  var featured = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 4);
  var body = '<section class="hero"><div class="container hero-inner"><div>' +
    '<span class="eyebrow">Brinquedos · Roupas · Cães &amp; gatos</span>' +
    '<h1>Achados que o seu pet <span>vai amar</span> — testados e explicados.</h1>' +
    '<p class="lead">Resenhas curtas, sem enrolação, dos brinquedos e roupas que realmente funcionam. Escolhemos cada item no Mercado Livre e no TikTok Shop e explicamos para quem serve.</p>' +
    '<div class="hero-actions"><a href="/produtos" class="btn btn-primary">Ver produtos</a><a href="/blog" class="btn btn-ghost">Ler os artigos</a></div>' +
    '</div><div class="hero-art" aria-hidden="true">🐕<span class="float one">🎾</span><span class="float two">🧥</span></div></div></section>' +
    '<div class="container">' + disclosure(false) + '</div>' +
    '<section class="section"><div class="container"><div class="section-head"><div><h2>Produtos em destaque</h2><p>Os favoritos de quem acompanha o blog.</p></div><a href="/produtos" class="link-arrow">Ver catálogo completo →</a></div>' + grid(featured) + '</div></section>' +
    '<section class="section section-alt"><div class="container"><div class="section-head"><div><h2>Últimos artigos</h2><p>Guias práticos com produtos relacionados no fim de cada post.</p></div><a href="/blog" class="link-arrow">Todos os artigos →</a></div><div class="article-grid">' + ARTICLES.map(articleCard).join('') + '</div></div></section>';
  return layout({ title: 'Patinha & Cia — brinquedos e roupas para pets', description: 'Resenhas e guias de brinquedos e roupas para cães e gatos, com ofertas selecionadas no Mercado Livre e no TikTok Shop.', active: 'home', body: body });
}

function productsPage(cat) {
  var list = cat ? PRODUCTS.filter(function (p) { return p.cat === cat; }) : PRODUCTS;
  function tab(href, label, key) {
    return '<a href="' + href + '"' + ((cat || 'todos') === key ? ' class="active"' : '') + '>' + label + '</a>';
  }
  var body = '<div class="container page-head"><h1>Catálogo</h1><p>Cada card leva direto para a oferta na loja. Os preços são de referência e podem mudar sem aviso.</p></div>' +
    '<section class="section" style="padding-top:28px"><div class="container">' +
    '<div class="filters">' + tab('/produtos', 'Todos', 'todos') + tab('/produtos?categoria=brinquedos', 'Brinquedos', 'brinquedos') + tab('/produtos?categoria=roupas', 'Roupas &amp; acessórios', 'roupas') + '</div>' +
    grid(list) + '<div style="margin-top:40px">' + disclosure(false) + '</div></div></section>';
  return layout({ title: (cat ? CAT_LABEL[cat] + ' para pets' : 'Catálogo de produtos para pets') + ' — Patinha & Cia', description: 'Brinquedos e roupas para cães e gatos com links para Mercado Livre e TikTok Shop.', active: 'produtos', body: body });
}

function productPage(p) {
  var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.slug !== p.slug; }).slice(0, 3);
  var media = p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '">' : '<span aria-hidden="true">' + p.emoji + '</span>';
  var body = '<div class="container"><p style="padding-top:28px;font-size:.85rem;color:var(--ink-soft)"><a href="/produtos">Catálogo</a> / <a href="/produtos?categoria=' + p.cat + '">' + esc(CAT_LABEL[p.cat]) + '</a></p>' +
    '<div class="product-detail"><div class="product-detail-media">' + media + '</div><div>' +
    '<span class="store-badge store-' + p.store + '" style="position:static;display:inline-block">' + STORE_LABEL[p.store] + '</span>' +
    '<h1>' + esc(p.name) + '</h1><p class="price-tag">' + esc(p.price) + '</p>' +
    '<p style="color:var(--ink-soft)">' + esc(p.desc) + '</p>' +
    '<a class="btn btn-primary" href="' + esc(p.url) + '" target="_blank" rel="sponsored nofollow noopener noreferrer">Ver oferta no ' + STORE_LABEL[p.store] + ' ↗</a>' +
    '<ul class="tag-list">' + p.tags.map(function (t) { return '<li>#' + esc(t) + '</li>'; }).join('') + '</ul>' +
    disclosure(true) + '</div></div></div>' +
    (related.length ? '<section class="section section-alt"><div class="container"><div class="section-head"><div><h2>Você também pode gostar</h2><p>Outros itens da mesma categoria.</p></div></div>' + grid(related) + '</div></section>' : '');
  return layout({ title: p.name + ' — Patinha & Cia', description: p.desc, active: 'produtos', body: body });
}

function blogPage() {
  var body = '<div class="container page-head"><h1>Artigos</h1><p>Guias curtos e diretos. No fim de cada artigo você encontra os produtos citados, com link para a loja.</p></div>' +
    '<section class="section" style="padding-top:28px"><div class="container"><div class="article-grid">' + ARTICLES.map(articleCard).join('') + '</div></div></section>';
  return layout({ title: 'Artigos sobre brinquedos e roupas para pets — Patinha & Cia', description: 'Guias práticos sobre brinquedos, roupas e bem-estar de cães e gatos, com produtos recomendados.', active: 'blog', body: body });
}

function renderBlock(b) {
  if (b.t === 'h') return '<h2>' + esc(b.text) + '</h2>';
  if (b.t === 'list') return '<ul>' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  if (b.t === 'quote') return '<blockquote>' + esc(b.text) + '</blockquote>';
  return '<p>' + esc(b.text) + '</p>';
}

function articlePage(a) {
  var related = a.related.map(function (s) { return bySlug(PRODUCTS, s); }).filter(Boolean);
  var next = ARTICLES.filter(function (x) { return x.slug !== a.slug; }).slice(0, 2);
  var body = '<article class="container article-page"><header class="article-header">' +
    '<p class="article-meta"><span class="pill">' + esc(a.category) + '</span><span>' + a.date + ' · ' + a.reading + ' de leitura</span></p>' +
    '<h1>' + esc(a.title) + '</h1><p class="article-excerpt">' + esc(a.excerpt) + '</p>' + disclosure(true) + '</header>' +
    '<div class="prose">' + a.blocks.map(renderBlock).join('') + '</div>' +
    (related.length ? '<section class="related"><h2>Produtos citados neste artigo</h2><p>Links de afiliado — o preço para você não muda.</p>' + grid(related) + '</section>' : '') +
    (next.length ? '<section class="related"><h2>Continue lendo</h2><ul style="padding-left:20px">' + next.map(function (n) { return '<li style="margin-bottom:8px"><a href="/blog/' + n.slug + '" class="link-arrow">' + esc(n.title) + '</a></li>'; }).join('') + '</ul></section>' : '') +
    '</article>';
  return layout({ title: a.title + ' — Patinha & Cia', description: a.excerpt, active: 'blog', body: body });
}

function aboutPage() {
  var body = '<article class="container article-page"><header class="article-header"><h1>Sobre a Patinha &amp; Cia</h1>' +
    '<p class="article-excerpt">Um blog feito para quem quer comprar melhor para o pet — sem cair em moda passageira nem em produto que quebra na primeira semana.</p></header>' +
    '<div class="prose">' +
    '<h2>Como escolhemos os produtos</h2><p>Cada item passa por três filtros: serve para o dia a dia do pet, tem avaliações consistentes na loja e o preço faz sentido pelo que entrega. Quando um produto tem uma limitação (tamanho, material, faixa de peso), escrevemos isso na descrição do card.</p>' +
    '<h2>Divulgação de afiliados</h2><p>Participamos dos programas de afiliados do <strong>Mercado Livre</strong> e do <strong>TikTok Shop</strong>. Isso significa que, ao clicar em um link de produto e concluir a compra, podemos receber uma comissão da loja.</p>' +
    '<ul><li>Você não paga nada a mais por isso.</li><li>O preço final é sempre o da loja, não o nosso.</li><li>A comissão não muda a nossa avaliação: produtos ruins são descartados antes de entrar no catálogo.</li></ul>' +
    '<h2>Preços e disponibilidade</h2><p>Os valores mostrados nos cards são de referência no momento da publicação e podem mudar sem aviso. Confira sempre o preço final na página da loja antes de comprar.</p>' +
    '<h2>Contato</h2><p>Sugestões de pauta, correções ou parcerias: escreva para <a href="mailto:contato@patinhaecia.com.br" class="link-arrow">contato@patinhaecia.com.br</a>.</p>' +
    '</div><div style="max-width:720px;margin:40px auto 0"><a href="/produtos" class="btn btn-primary">Ver o catálogo</a></div></article>';
  return layout({ title: 'Sobre e divulgação de afiliados — Patinha & Cia', description: 'Como escolhemos os produtos e como funcionam os links de afiliado do Mercado Livre e do TikTok Shop.', active: 'sobre', body: body });
}

function notFound() {
  var body = '<main class="container error-page"><p style="font-size:3.5rem;margin:0 0 8px" aria-hidden="true">🐶</p>' +
    '<h1>Página não encontrada</h1><p>O link que você abriu não existe ou foi movido.</p>' +
    '<a href="/" class="btn btn-primary">Voltar para a home</a></main>';
  return layout({ title: 'Página não encontrada — Patinha & Cia', description: 'Página não encontrada.', active: '', body: body });
}

function html(body, status) {
  return new Response(body, {
    status: status || 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'x-content-type-options': 'nosniff'
    }
  });
}

export default {
  async fetch(request) {
    var url = new URL(request.url);
    var path = url.pathname;
    if (path.length > 1 && path.charAt(path.length - 1) === '/') path = path.slice(0, -1);
    var parts = path.split('/').filter(function (s) { return s.length > 0; });

    if (parts.length === 0) return html(home());

    if (parts[0] === 'produtos' && parts.length === 1) {
      var c = url.searchParams.get('categoria');
      return html(productsPage(c === 'brinquedos' || c === 'roupas' ? c : null));
    }
    if (parts[0] === 'produtos' && parts.length === 2) {
      var p = bySlug(PRODUCTS, parts[1]);
      return p ? html(productPage(p)) : html(notFound(), 404);
    }
    if (parts[0] === 'blog' && parts.length === 1) return html(blogPage());
    if (parts[0] === 'blog' && parts.length === 2) {
      var a = bySlug(ARTICLES, parts[1]);
      return a ? html(articlePage(a)) : html(notFound(), 404);
    }
    
    if (parts[0] === 'sobre') return html(aboutPage());

    return html(notFound(), 404);
  }
};
