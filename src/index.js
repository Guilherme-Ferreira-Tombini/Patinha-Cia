
const SITE = {
  name: "Tuppaw",
  description: "Produtos selecionados e dicas para cuidar melhor dos seus pets.",
  email: "contato@tuppaw.com.br"
};

const STORES = {
  "mercado-livre": "Mercado Livre",
  "tiktok-shop": "TikTok Shop"
};

const CATEGORIES = {
  alimentacao: "Alimentação",
  brinquedos: "Brinquedos",
  roupas: "Roupas e acessórios",
  higiene: "Higiene",
  passeio: "Passeio",
  conforto: "Conforto",
  saude: "Saúde e bem-estar",
  outros: "Outros"
};

const PRODUCTS = [
  {
    slug: "comedouro-bebedouro-automatico-2-em-1",
    name: "Comedouro e Bebedouro Automático Duplo 2em1 Pet 800ml Água 1600ml Ração Desmontável Base Antiderrapante Snickzo para Gatos",
    category: "alimentacao",
    store: "mercado-livre",
    price: "R$ 69,99",
    url: "https://meli.la/2GHmZPS",
    image: "/img/produto1.png",
    images: ["/img/produto1.png"],
    description: "Procurando praticidade no dia a dia do seu pet, mesmo quando você sai de casa? Esse kit comedouro e bebedouro 2 em 1 funciona por gravidade, sem precisar de energia elétrica, perfeito para gatos e cachorros de pequeno e médio porte.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "alimentação"]
  },
  {
    slug: "kit-escova-rasqueadeira-pet",
    name: "Kit Escova Rasqueadeira Pet + Luva Removedora de Pelos de Cachorro e Gato Tira Pelos Mortos Pelo Longo e Curto Boa Dica",
    category: "higiene",
    store: "mercado-livre",
    price: "R$ 25,50",
    url: "https://meli.la/1L6nk9D",
    image: "/img/produto2.png",
    images: ["/img/produto2.png"],
    description: "Composto por uma Luva Removedora de Pelos e uma Escova Rasqueadeira, permite tanto a limpeza superficial quanto uma remoção mais profunda dos pelos acumulados.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "higiene", "cuidados"]
  },
  {
    slug: "tapete-higienico-descartavel-luxena",
    name: "Tapete Higiênico Descartável Luxena para Cães e Gatos 50x60 cm com 50 Unidades e Eliminação de Odor Com Camadas De Proteção",
    category: "higiene",
    store: "mercado-livre",
    price: "R$ 46,90",
    url: "https://meli.la/19FUM2H",
    image: "/img/produto3.png",
    images: ["/img/produto3.png"],
    description: "Mantenha sua casa limpa e seu pet confortável com o Tapete Higiênico Descartável Ultra Absorvente. Produzido com materiais de alta qualidade, oferece absorção rápida, controle de odores e proteção contra vazamentos, proporcionando muito mais praticidade no dia a dia.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "higiene", "cuidados"]
  },
   {
    slug: "Alicate Cortador De Unha Pet Cães Gatos + Lixa Profissional",
    name: "Alicate Cortador De Unha Pet Cães Gatos + Lixa Profissional",
    category: "higiene",
    store: "mercado-livre",
    price: "R$ 19,99",
    url: "https://meli.la/2W98C3T",
    image: "/img/produto4.png",
    images: ["/img/produto4.png"],
    description: "Cuide das unhas do seu pet em casa, com segurança e sem precisar ir ao petshop.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "higiene", "cuidados"]
  },
  {
    slug: "Kit 8 Brinquedos Interativos Para Gato Com Varinha Diversão",
    name: "Kit 8 Brinquedos Interativos Para Gato Com Varinha Diversão",
    category: "brinquedos",
    store: "mercado-livre",
    price: "R$ 24,90",
    url: "https://meli.la/1kiQyef",
    image: "/img/produto5.png",
    images: ["/img/produto5.png"],
    description: "Este kit contém 8 brinquedos interativos para gatos. Os brinquedos são sortidos e serão enviados aleatoriamente, conforme a disponibilidade em estoque. Cada kit inclui uma varinha.",
    emoji: "🐾",
    featured: true,
    tags: ["gatos", "brinquedos", "kits"]
  },
  {
    slug: "Seringa P/ Dar Aplicar Medicar Remedio Seguro Cães Gatinhos",
    name: "Seringa P/ Dar Aplicar Medicar Remedio Seguro Cães Gatinhos",
    category: "saude",
    store: "mercado-livre",
    price: "R$ 19,00",
    url: "https://meli.la/1uUAysJ",
    image: "/img/produto6.png",
    images: ["/img/produto6.png"],
    description: "Este aplicador de comprimidos é uma ferramenta essencial para manter a saúde do seu pet em dia. Com ele, você poderá administrar medicamentos em formato de comprimidos ou líquidos, além de alimentos líquidos/pastosos.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "medicamentos"]
  },
  {
    slug: "Coleira Cachorro Pitbull Fita Dupla Regulagem Vai Com Guia",
    name: "Coleira Cachorro Pitbull Fita Dupla Regulagem Vai Com Guia",
    category: "passeio",
    store: "mercado-livre",
    price: "R$ 36,00",
    url: "https://meli.la/1pX6bEx",
    image: "/img/produto7.png",
    images: ["/img/produto7.png"],
    description: "Peitoral totalmente produzido em fita dupla! Costurado, produzido com ferragens niqueladas, nosso peitoral proporciona segurança e durabilidade! Acompanha guia com mola anti impacto, super forte e que garante ainda mais confiança e tranquilidade no passeio!",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "passeio", "segurança"]
  },
  {
    slug: "Whiskas Sachê 85g Caixa 24 Un Mix Frango Atum Carne",
    name: "Whiskas Sachê 85g Caixa 24 Un Mix Frango Atum Carne",
    category: "alimentacao",
    store: "mercado-livre",
    price: "R$ 54,32",
    url: "https://meli.la/1tpjQSd",
    image: "/img/produto8.png",
    images: ["/img/produto8.png"],
    description: "Alimento rico em proteína animal de alto valor biológico, contém minerais como cálcio, fósforo, potássio e ferro, vitaminas A, D e E, fibras e ácidos graxos essenciais. Estes nutrientes promovem o fortalecimento do sistema imunológico do seu animal de estimação e o bom funcionamento de seus sistemas vitais.",
    emoji: "🐾",
    featured: true,
    tags: ["gatos", "alimentacao", "saúde"]
  },
  {
    slug: "Localizador Smart Tag Find My para Pet com Coleira Compatível com iPhone Branco",
    name: "Localizador Smart Tag Find My para Pet com Coleira Compatível com iPhone Branco",
    category: "roupas",
    store: "mercado-livre",
    price: "R$ 31,42",
    url: "https://meli.la/24h2WMH",
    image: "/img/produto9.png",
    images: ["/img/produto9.png"],
    description: "Localizador inteligente para pets, compatível com iPhone. Permite rastrear a localização do seu animal de estimação em tempo real, garantindo mais segurança e tranquilidade durante passeios e atividades ao ar livre.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "segurança", "passeio"]
  },
  {
    slug: "Peitoral Ergonômico Promoforce De Náilon Para Cães E Gatos, Azul-turquesa L Com Guia E Faixa Reflexiva L- 7 Kg A 10 Kg",
    name: "Peitoral Ergonômico Promoforce De Náilon Para Cães E Gatos, Azul-turquesa L Com Guia E Faixa Reflexiva L- 7 Kg A 10 Kg",
    category: "saude",
    store: "mercado-livre",
    price: "R$ 23,99",
    url: "https://meli.la/17P6xLF",
    image: "/img/produto10.png",
    images: ["/img/produto10.png"],
    description: "Indicado para cães e gatos, este tamanho L é ideal para pets de 7 kg a 10 kg. Com peso de 100 g, oferece leveza sem abrir mão da segurança e da praticidade. Uma escolha funcional para quem busca bem-estar, controle e conforto em um único acessório para passeio.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "segurança", "passeio"]
  },
   {
    slug: "Brinquedo Pelúcia Mordedor Com Apito Para Cachorro Abacate",
    name: "Brinquedo Pelúcia Mordedor Com Apito Para Cachorro Abacate",
    category: "brinquedos",
    store: "mercado-livre",
    price: "R$ 29,99",
    url: "https://meli.la/31m8Wqx",
    image: "/img/produto11.png",
    images: ["/img/produto11.png"],
    description: "Indicado para cães e gatos, este tamanho L é ideal para pets de 7 kg a 10 kg. Com peso de 100 g, oferece leveza sem abrir mão da segurança e da praticidade. Uma escolha funcional para quem busca bem-estar, controle e conforto em um único acessório para passeio.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "brinquedos", "diversão"]
  },
   {
    slug: "Casa De Cães Para Pet N4 Porte Pequeno Desmontável Caminha Preto",
    name: "Casa De Cães Para Pet N4 Porte Pequeno Desmontável Caminha Preto",
    category: "passeio",
    store: "mercado-livre",
    price: "R$ 54,99",
    url: "https://meli.la/2bAPgCG",
    image: "/img/produto12.png",
    images: ["/img/produto12.png"],
    description: "Ofereça ao seu pet um espaço confortável e seguro com esta casa para cães de porte pequeno. Desmontável e fácil de montar, proporciona um ambiente acolhedor para descanso e lazer.",
    emoji: "🐾",
    featured: true,
    tags: ["cães", "gatos", "passeio", "conforto"]
  },
];

// ======================================================
// 3. ARTIGOS DO BLOG
// ======================================================


const ARTICLES = [
  {
    slug: "brinquedos-que-gastam-energia-do-cao",
    title: "5 brinquedos que gastam a energia do seu cão em 15 minutos",
    excerpt: "Nem todo passeio longo resolve. Estes brinquedos trabalham o faro e o cérebro e ajudam a manter seu cão estimulado.",
    category: "Brinquedos",
    date: "18 de nov. de 2026",
    reading: "5 min",
    emoji: "🐕",
    blocks: [
      {
        type: "p",
        text: "Cansaço físico e cansaço mental são coisas diferentes. Um cão que corre muito, mas não usa o faro, pode continuar agitado dentro de casa."
      },
      { type: "h", text: "1. Tapete olfativo" },
      {
        type: "p",
        text: "Espalhe petiscos entre as tiras de feltro e deixe o cão farejar. É uma atividade interessante para estimular o comportamento natural de busca."
      },
      { type: "h", text: "2. Bolinha com guizo" },
      {
        type: "p",
        text: "Prefira bolinhas próprias para animais, resistentes e de tamanho adequado ao porte do seu cão."
      },
      { type: "h", text: "3. Mordedor de corda" },
      {
        type: "p",
        text: "Pode ser usado em brincadeiras supervisionadas de cabo de guerra. Verifique regularmente se o brinquedo está soltando fios."
      },
      { type: "h", text: "4. Brinquedos recheáveis" },
      {
        type: "p",
        text: "Podem ser preenchidos com alimentos adequados para cães e ajudam a manter o animal ocupado."
      },
      { type: "h", text: "5. Bolinha dispensadora de ração" },
      {
        type: "p",
        text: "Transforma parte da alimentação em uma atividade de busca e estimulação."
      },
      {
        type: "quote",
        text: "Brincadeiras curtas e frequentes podem ajudar a enriquecer a rotina do seu cão."
      },
      { type: "h", text: "Como começar" },
      {
        type: "list",
        items: [
          "Apresente um brinquedo por vez.",
          "Comece com atividades fáceis.",
          "Observe se o brinquedo é adequado ao porte do animal.",
          "Supervisione as brincadeiras."
        ]
      }
    ]
  },
  {
    slug: "como-escolher-roupa-para-pet-no-frio",
    title: "Como escolher a roupa certa para o seu pet no frio",
    excerpt: "Aprenda a medir seu animal, escolher tecidos confortáveis e entender quando uma roupa pode ser útil.",
    category: "Roupas",
    date: "10 de nov. de 2026",
    reading: "6 min",
    emoji: "🧣",
    blocks: [
      {
        type: "p",
        text: "Roupas para pets podem ajudar a manter o conforto em dias frios, principalmente para animais mais sensíveis às baixas temperaturas."
      },
      {
        type: "h",
        text: "Quem pode precisar de roupa?"
      },
      {
        type: "list",
        items: [
          "Animais de pelo curto.",
          "Filhotes e pets idosos.",
          "Animais que sentem frio com facilidade."
        ]
      },
      { type: "h", text: "Como medir seu pet" },
      {
        type: "list",
        items: [
          "Comprimento: da base do pescoço até o início da cauda.",
          "Tórax: meça a parte mais larga do peito.",
          "Pescoço: meça sem apertar a fita."
        ]
      },
      {
        type: "p",
        text: "Confira a tabela de medidas do fabricante antes de comprar. A roupa deve permitir que o animal caminhe e se movimente normalmente."
      },
      { type: "h", text: "O que evitar" },
      {
        type: "list",
        items: [
          "Roupas apertadas.",
          "Peças com partes pequenas que possam ser engolidas.",
          "Tecidos que causem irritação.",
          "Deixar a roupa molhada no animal."
        ]
      },
      {
        type: "quote",
        text: "O conforto e a liberdade de movimento devem vir sempre em primeiro lugar."
      }
    ]
  },
  {
    slug: "brinquedos-para-gatos-o-que-funciona",
    title: "Brinquedos para gatos: o que realmente funciona",
    excerpt: "Entenda como estimular o instinto de caça dos gatos com brincadeiras simples e seguras.",
    category: "Brinquedos",
    date: "29 de out. de 2026",
    reading: "4 min",
    emoji: "🐈",
    blocks: [
      {
        type: "p",
        text: "Gatos são curiosos e gostam de atividades que estimulem seus sentidos. Brinquedos que simulam movimentos de pequenas presas podem despertar seu interesse."
      },
      { type: "h", text: "Varinhas com penas" },
      {
        type: "p",
        text: "Movimente a varinha de maneira suave, com pequenas pausas e mudanças de direção. Deixe o gato perseguir o brinquedo."
      },
      { type: "h", text: "Bolinhas" },
      {
        type: "p",
        text: "Bolinhas leves e de tamanho adequado podem estimular a curiosidade e a atividade física."
      },
      { type: "h", text: "Túneis e caixas" },
      {
        type: "p",
        text: "Muitos gatos gostam de explorar espaços fechados e esconderijos. Túneis próprios para pets podem enriquecer o ambiente."
      },
      { type: "h", text: "Cuidados importantes" },
      {
        type: "list",
        items: [
          "Evite deixar linhas e fios soltos ao alcance do gato.",
          "Retire brinquedos danificados.",
          "Supervisione brinquedos com peças pequenas.",
          "Alterne as brincadeiras para manter o interesse."
        ]
      },
      {
        type: "quote",
        text: "Alguns minutos de brincadeira diária podem fazer diferença na rotina do seu gato."
      }
    ]
  },
  {
    slug: "cuidados-com-pet-que-fazem-diferenca",
    title: "7 cuidados com seu pet que fazem toda a diferença na saúde dele",
    excerpt: "Pequenos hábitos do dia a dia podem melhorar a qualidade de vida do seu cão ou gato. Veja o que merece atenção na rotina.",
    category: "Cuidados",
    date: "26 de dez. de 2026",
    reading: "6 min",
    emoji: "🐾",
    blocks: [
      {
        type: "p",
        text: "Cuidar de um pet vai muito além de oferecer comida e carinho. A saúde e o bem-estar dos animais dependem de pequenos cuidados diários que, muitas vezes, passam despercebidos. Criar uma rotina de atenção ajuda a prevenir problemas e proporciona uma vida mais confortável para seu companheiro."
      },
      {
        type: "h",
        text: "1. Observe a quantidade de água que ele bebe"
      },
      {
        type: "p",
        text: "A hidratação é essencial para o funcionamento do organismo. Mantenha sempre água limpa e fresca disponível. Uma mudança repentina na quantidade de água consumida pode ser um sinal de que algo não está bem."
      },
      {
        type: "h",
        text: "2. Cuide da higiene dos dentes"
      },
      {
        type: "p",
        text: "A saúde bucal também merece atenção. O acúmulo de placa pode causar mau hálito, inflamações e problemas nos dentes. Utilize produtos próprios para animais e converse com um veterinário sobre a frequência ideal de escovação."
      },
      {
        type: "h",
        text: "3. Não esqueça de limpar os ouvidos"
      },
      {
        type: "p",
        text: "Observe regularmente se existem mau cheiro, vermelhidão ou secreções. Não introduza cotonetes no canal auditivo. A limpeza deve ser feita com produtos apropriados e orientação veterinária."
      },
      {
        type: "h",
        text: "4. Mantenha as unhas no tamanho adequado"
      },
      {
        type: "p",
        text: "Unhas muito compridas podem atrapalhar a caminhada e causar desconforto. A frequência do corte varia de acordo com o animal e seu nível de atividade. Se não souber como cortar, procure ajuda profissional."
      },
      {
        type: "h",
        text: "5. Escove os pelos regularmente"
      },
      {
        type: "p",
        text: "A escovação ajuda a retirar pelos soltos, reduzir nós e observar alterações na pele. Escolha uma escova adequada ao tipo de pelagem e faça movimentos delicados."
      },
      {
        type: "h",
        text: "6. Reserve um momento para brincar"
      },
      {
        type: "p",
        text: "Brincadeiras estimulam o corpo e a mente. Bolinhas, brinquedos interativos, varinhas para gatos e atividades de farejamento podem ajudar a combater o tédio e enriquecer a rotina."
      },
      {
        type: "h",
        text: "7. Mantenha as consultas veterinárias em dia"
      },
      {
        type: "p",
        text: "Vacinas, controle de parasitas, avaliação nutricional e exames preventivos fazem parte dos cuidados importantes. Mesmo quando o animal parece saudável, as consultas ajudam a identificar possíveis problemas precocemente."
      },
      {
        type: "quote",
        text: "O melhor cuidado é aquele que acontece todos os dias, com atenção, carinho e responsabilidade."
      },
      {
        type: "h",
        text: "Monte uma rotina de cuidados"
      },
      {
        type: "list",
        items: [
          "Ofereça água limpa e alimentação adequada.",
          "Observe o comportamento e o apetite do seu pet.",
          "Reserve tempo para brincadeiras e atividades.",
          "Mantenha a higiene dos acessórios e do ambiente.",
          "Não deixe consultas e vacinas para depois."
        ]
      },
      {
        type: "p",
        text: "Cada animal tem necessidades diferentes. Por isso, adapte os cuidados à idade, ao porte, à espécie e às orientações do médico-veterinário."
      }
    ]
  },
  {
    slug: "curiosidades-sobre-caes-e-gatos",
    title: "10 curiosidades sobre cães e gatos que quase ninguém conhece",
    excerpt: "Você sabia que o focinho dos cães é único e que os gatos podem reconhecer a voz dos tutores? Descubra fatos surpreendentes sobre os pets.",
    category: "Curiosidades",
    date: "26 de dez. de 2026",
    reading: "7 min",
    emoji: "🐶",
    blocks: [
      {
        type: "p",
        text: "Cães e gatos convivem conosco há muito tempo, mas ainda guardam características fascinantes. Alguns comportamentos que parecem estranhos têm explicações interessantes ligadas aos sentidos, à comunicação e aos instintos desses animais."
      },
      {
        type: "h",
        text: "1. O focinho dos cães é como uma impressão digital"
      },
      {
        type: "p",
        text: "As marcas e linhas presentes no focinho de cada cão possuem padrões individuais. Assim como nossas impressões digitais, elas podem ser diferentes de um animal para outro."
      },
      {
        type: "h",
        text: "2. Gatos conseguem reconhecer a voz de seus tutores"
      },
      {
        type: "p",
        text: "Estudos indicam que gatos conseguem distinguir a voz de pessoas conhecidas, inclusive de seus tutores. Isso não significa que sempre vão responder quando são chamados: muitas vezes, simplesmente preferem continuar fazendo o que estão fazendo."
      },
      {
        type: "h",
        text: "3. Cães conseguem perceber cheiros que nem imaginamos"
      },
      {
        type: "p",
        text: "O olfato dos cães é extremamente desenvolvido. Eles conseguem identificar odores muito sutis e utilizar esse sentido para explorar o ambiente, reconhecer pessoas e encontrar objetos."
      },
      {
        type: "h",
        text: "4. O ronronar dos gatos não significa apenas felicidade"
      },
      {
        type: "p",
        text: "Os gatos costumam ronronar quando estão relaxados, mas também podem fazer isso em situações de estresse, desconforto ou quando procuram se tranquilizar. É importante observar o restante do comportamento."
      },
      {
        type: "h",
        text: "5. Cães também sonham"
      },
      {
        type: "p",
        text: "Durante o sono, alguns cães movimentam as patas, mexem as orelhas e fazem pequenos sons. Esses movimentos podem acontecer durante fases do sono associadas aos sonhos."
      },
      {
        type: "h",
        text: "6. Os bigodes dos gatos são ferramentas de orientação"
      },
      {
        type: "p",
        text: "Os bigodes são pelos sensoriais muito sensíveis. Eles ajudam o gato a perceber mudanças no ambiente, detectar movimentos do ar e avaliar espaços. Nunca devem ser cortados por motivos estéticos."
      },
      {
        type: "h",
        text: "7. O nariz dos cães pode ajudar a identificar mudanças no ambiente"
      },
      {
        type: "p",
        text: "Além de reconhecer cheiros, os cães utilizam o focinho para investigar o mundo ao redor. Farejar é uma atividade natural e importante para o bem-estar deles."
      },
      {
        type: "h",
        text: "8. Gatos usam o corpo inteiro para se comunicar"
      },
      {
        type: "p",
        text: "A posição da cauda, das orelhas, dos olhos e até dos bigodes pode transmitir informações sobre o estado emocional do gato. Observar o conjunto desses sinais ajuda a entender melhor o animal."
      },
      {
        type: "h",
        text: "9. Cães podem aprender a identificar palavras"
      },
      {
        type: "p",
        text: "Com treinamento e repetição, muitos cães aprendem a associar palavras a objetos, ações e comandos. Alguns conseguem reconhecer nomes de brinquedos e diferenciar instruções."
      },
      {
        type: "h",
        text: "10. Cada gato tem um jeito próprio de demonstrar carinho"
      },
      {
        type: "p",
        text: "Piscar lentamente, esfregar a cabeça, ficar por perto e dormir próximo ao tutor podem ser formas de interação e confiança. Nem todo gato demonstra afeto da mesma maneira."
      },
      {
        type: "quote",
        text: "Quanto mais conhecemos nossos pets, melhor conseguimos entender suas necessidades e respeitar seu jeito de ser."
      },
      {
        type: "h",
        text: "O que essas curiosidades ensinam?"
      },
      {
        type: "p",
        text: "Cães e gatos possuem sentidos e formas de comunicação muito diferentes dos nossos. Observar seus hábitos, respeitar seus limites e aprender sobre seus comportamentos torna a convivência mais saudável e especial."
      }
    ]
  }
];


// ======================================================
// 4. ESTILOS DO SITE
// ======================================================

const CSS = `
:root {
  --cream: #fff8f0;
  --cream-deep: #fdeede;
  --ink: #2b2118;
  --ink-soft: #6b5c4d;
  --coral: #ff7a59;
  --coral-dark: #e85f3d;
  --teal: #2f9e8f;
  --yellow: #ffc94d;
  --white: #fff;
  --line: #ecdcc9;
  --radius: 18px;
  --shadow: 0 10px 30px rgba(43,33,24,.08);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--cream);
  color: var(--ink);
  font-family: Inter, Arial, sans-serif;
  font-size: 16px;
  line-height: 1.65;
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

h1, h2, h3 {
  font-family: Georgia, serif;
  line-height: 1.2;
}

.container {
  width: 100%;
  max-width: 1120px;
  margin: auto;
  padding: 0 20px;
}

/* CABEÇALHO */

.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(255,248,240,.97);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(10px);
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 72px;
  gap: 15px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: Georgia, serif;
  font-size: 1.3rem;
  font-weight: bold;
}

.brand img {
  width: 120px;
  height: 45px;
  object-fit: contain;
}

.brand-mark {
  background: var(--coral);
  padding: 7px 11px;
  border-radius: 12px;
}

.brand em {
  color: var(--coral);
}

.nav {
  display: flex;
  gap: 8px;
}

.nav a {
  padding: 8px 14px;
  border-radius: 30px;
  color: var(--ink-soft);
  font-weight: 600;
}

.nav a:hover,
.nav a.active {
  background: var(--ink);
  color: white;
}

/* BOTÕES */

.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 12px 20px;
  border-radius: 30px;
  font-weight: 700;
  transition: .2s;
  cursor: pointer;
}

.btn-primary {
  background: var(--coral);
  color: white;
}

.btn-primary:hover {
  background: var(--coral-dark);
  transform: translateY(-2px);
}

.btn-buy {
  background: var(--ink);
  color: white;
  padding: 9px 15px;
  font-size: .85rem;
}

.btn-buy:hover {
  background: var(--teal);
}

/* DESTAQUE INICIAL */

.hero {
  padding: 65px 0;
  background:
    radial-gradient(circle at 85% 15%, rgba(255,201,77,.35), transparent 45%),
    radial-gradient(circle at 10% 80%, rgba(47,158,143,.18), transparent 45%);
}

.hero-inner {
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  gap: 45px;
  align-items: center;
}

.eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 30px;
  background: white;
  border: 1px solid var(--line);
  font-size: .8rem;
  font-weight: bold;
}

.hero h1 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
}

.hero h1 span {
  color: var(--coral);
}

.lead {
  color: var(--ink-soft);
  font-size: 1.1rem;
}

.hero-art {
  display: grid;
  place-items: center;
  font-size: 8rem;
}

.hero-art img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

/* SEÇÕES */

.section {
  padding: 55px 0;
}

.section-alt {
  background: white;
  border-top: 1px solid var(--line);
}

.section-head {
  margin-bottom: 28px;
}

.section-head h2 {
  font-size: 2rem;
}

.section-head p {
  color: var(--ink-soft);
}

/* PRODUTOS */

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
}

.product-card {
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  transition: .2s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.product-media {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  background: var(--cream-deep);
  overflow: hidden;
}

.product-media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 8px;
}

.image-placeholder {
  font-size: 5rem;
}

.store-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 11px;
  border-radius: 20px;
  font-size: .7rem;
  font-weight: bold;
  color: white;
  background: #2d3277;
}

.store-tiktok-shop {
  background: #111;
}

.product-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 18px;
}

.product-category {
  color: var(--teal);
  font-size: .75rem;
  font-weight: bold;
  text-transform: uppercase;
}

.product-name {
  font-size: 1.15rem;
}

.product-desc {
  color: var(--ink-soft);
  font-size: .9rem;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-top: 14px;
  margin-top: auto;
  border-top: 1px dashed var(--line);
}

.product-price {
  font-family: Georgia, serif;
  font-size: 1.2rem;
  font-weight: bold;
}

/* DETALHES DO PRODUTO */

.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
  padding: 45px 0;
  align-items: start;
}

.product-detail-media {
  display: block;
  width: 100%;
  overflow: hidden;
  border-radius: 16px;
}

.product-detail-media img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 450px;
  object-fit: cover;
  background: white;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 0;
}

.product-detail-media .main-image {
  display: block;
  grid-column: auto;
  width: 100%;
  height: 500px;
  min-height: 500px;
  object-fit: cover;
}

.product-detail h1 {
  font-size: 2rem;
}

.price-tag {
  font-size: 2rem;
  font-weight: bold;
  font-family: Georgia, serif;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  list-style: none;
}

.tag-list li {
  background: var(--cream-deep);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: .8rem;
}

/* FILTROS */

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 25px;
}

.filters a {
  padding: 8px 15px;
  border-radius: 25px;
  background: white;
  border: 1px solid var(--line);
  font-weight: 600;
}

.filters a.active,
.filters a:hover {
  background: var(--ink);
  color: white;
}

/* ARTIGOS */

.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 22px;
}

.article-card {
  background: white;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
}

.article-media {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  background: var(--cream-deep);
  font-size: 3rem;
}

.article-body {
  padding: 20px;
}

.article-meta {
  font-size: .8rem;
  color: var(--ink-soft);
}

.pill {
  background: var(--cream-deep);
  padding: 4px 10px;
  border-radius: 20px;
}

.article-title {
  font-size: 1.2rem;
}

.article-excerpt {
  color: var(--ink-soft);
}

.link-arrow {
  color: var(--coral);
  font-weight: bold;
}

/* AVISO DE AFILIADOS */

.affiliate-banner {
  display: flex;
  gap: 12px;
  padding: 16px;
  margin: 25px 0;
  border-radius: 16px;
  background: var(--cream-deep);
  border: 1px dashed #e2c9a8;
  color: var(--ink-soft);
  font-size: .9rem;
}

.affiliate-banner p {
  margin: 0;
}

/* TÍTULOS DAS PÁGINAS */

.page-head {
  padding: 50px 0 10px;
}

.page-head h1 {
  font-size: 2.5rem;
}

.page-head p {
  color: var(--ink-soft);
}

/* PÁGINA DO ARTIGO */

.article-page {
  padding: 45px 20px 65px;
}

.article-header {
  max-width: 760px;
  margin: 0 auto 35px;
}

.article-header h1 {
  font-size: 2.5rem;
}

.prose {
  max-width: 720px;
  margin: auto;
  font-size: 1.05rem;
}

.prose h2 {
  margin-top: 35px;
}

.prose blockquote {
  padding: 18px;
  border-left: 4px solid var(--coral);
  background: white;
  border-radius: 10px;
}

.prose li {
  margin-bottom: 8px;
}

.related {
  max-width: 900px;
  margin: 55px auto 0;
}

/* RODAPÉ */

.site-footer {
  margin-top: 40px;
  padding: 45px 0 25px;
  background: var(--ink);
  color: white;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 30px;
}

.footer-text {
  color: #bfae9d;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-legal {
  padding-top: 20px;
  margin-top: 25px;
  border-top: 1px solid #574a3f;
  color: #bfae9d;
  font-size: .8rem;
}

/* ESTADOS VAZIOS E ERROS */

.error-page {
  text-align: center;
  padding: 90px 20px;
}

.empty-state {
  padding: 35px;
  color: var(--ink-soft);
  background: white;
  border-radius: var(--radius);
  text-align: center;
}

/* =========================================
   RESPONSIVIDADE PARA TABLETS E CELULARES
   ========================================= */

@media (max-width: 768px) {

  html {
    scroll-padding-top: 70px;
  }

  body {
    font-size: 14px;
    line-height: 1.55;
    overflow-x: hidden;
  }

  .container {
    padding-left: 18px;
    padding-right: 18px;
  }

  /* CABEÇALHO */

  .site-header {
    position: sticky;
    top: 0;
  }

  .header-inner {
    min-height: 60px;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 7px;
    padding-bottom: 7px;
  }

  .brand {
    gap: 8px;
    font-size: 19px;
  }

  .brand img {
    width: 105px;
    height: 40px;
    object-fit: contain;
  }

  .nav {
    display: flex;
    width: 100%;
    gap: 6px;
    overflow-x: auto;
    padding: 3px 0 6px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .nav::-webkit-scrollbar {
    display: none;
  }

  .nav a {
    flex: 0 0 auto;
    white-space: nowrap;
    font-size: 12px;
    padding: 7px 11px;
    border-radius: 25px;
  }

  /* TÍTULOS */

  h1 {
    font-size: clamp(30px, 8vw, 42px);
    line-height: 1.1;
    letter-spacing: -1px;
  }

  h2 {
    font-size: clamp(25px, 6vw, 32px);
    line-height: 1.15;
  }

  h3 {
    font-size: 19px;
  }

  /* INÍCIO */

  .hero {
    padding: 32px 0 28px;
  }

  .hero-inner {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .hero-content {
    width: 100%;
    text-align: left;
  }

  .hero-content p {
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 18px;
  }

  .hero-art {
    width: 100%;
    max-width: 280px;
    margin: 0 auto;
    aspect-ratio: 1 / .85;
    padding: 16px;
    border-radius: 20px;
  }

  .hero-art img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  /* BOTÕES */

  .btn,
  button,
  .button {
    min-height: 40px;
    padding: 10px 15px;
    font-size: 13px;
    border-radius: 11px;
  }

  .hero .btn {
    width: 100%;
    justify-content: center;
  }

  /* SEÇÕES */

  .section {
    padding: 32px 0;
  }

  .section-head {
    margin: 0 0 20px;
  }

  .section-head h2 {
    font-size: 25px;
    line-height: 1.25;
    margin: 0 0 8px;
  }

  .section-head p {
    font-size: 13px;
  }

  /* CARDS DE PRODUTOS */

  .product-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px;
  }

  .product-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border-radius: 13px;
    border: 1px solid var(--line);
    box-shadow: 0 2px 7px rgba(43, 33, 24, .05);
    overflow: hidden;
  }

  .product-card:hover {
    transform: none;
    box-shadow: 0 3px 10px rgba(43, 33, 24, .08);
  }

  .product-media {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / .82;
    padding: 5px;
    background: var(--cream-deep);
    overflow: hidden;
  }

  .product-media img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 0;
  }

  .image-placeholder {
    font-size: 2.5rem;
  }

  .store-badge {
    top: 6px;
    left: 6px;
    padding: 3px 6px;
    font-size: 8px;
    border-radius: 12px;
  }

  .product-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    padding: 8px;
    gap: 3px;
  }

  .product-category {
    font-size: 8px;
    line-height: 1.2;
    letter-spacing: .3px;
  }

  .product-name {
    font-family: Inter, Arial, sans-serif;
    font-size: 11px;
    line-height: 1.3;
    margin: 0;
    min-height: 29px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .product-desc {
    font-size: 9px;
    line-height: 1.3;
    margin: 2px 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .product-footer {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    padding-top: 7px;
    margin-top: auto;
    border-top: 1px dashed var(--line);
  }

  .product-price {
    font-family: Inter, Arial, sans-serif;
    font-size: 14px;
    font-weight: 800;
    line-height: 1.2;
  }

  .btn-buy {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    min-height: 31px;
    padding: 6px 4px;
    border-radius: 8px;
    font-size: 10px;
    font-weight: 700;
    text-align: center;
    white-space: nowrap;
  }

  /* DETALHES DO PRODUTO */

  .product-detail {
    grid-template-columns: 1fr;
    gap: 18px;
    padding: 25px 0;
  }

  .product-detail-media img {
    min-height: 0;
    height: auto;
    max-height: 350px;
    object-fit: contain;
  }

  .product-detail-media .main-image {
    height: auto;
    min-height: 0;
    max-height: 350px;
    object-fit: contain;
  }

  .product-detail h1 {
    font-size: 26px;
  }

  .price-tag {
    font-size: 25px;
  }

  /* FILTROS */

  .filters {
    display: flex;
    gap: 7px;
    overflow-x: auto;
    padding-bottom: 7px;
    margin-bottom: 18px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .filters::-webkit-scrollbar {
    display: none;
  }

  .filters a {
    flex: 0 0 auto;
    white-space: nowrap;
    padding: 7px 11px;
    font-size: 12px;
  }

  /* ARTIGOS */

  .article-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .article-card {
    border-radius: 13px;
  }

  .article-media {
    aspect-ratio: 16 / 10;
    font-size: 2rem;
  }

  .article-body {
    padding: 11px;
  }

  .article-title {
    font-size: 14px;
    line-height: 1.3;
  }

  .article-excerpt {
    font-size: 11px;
    line-height: 1.45;
  }

  .article-meta {
    font-size: 10px;
  }

  /* TÍTULOS DO CATÁLOGO E DOS ARTIGOS */

  .page-head {
    padding: 30px 20px 12px;
    margin: 0 auto;
  }

  .page-head h1 {
    font-size: 30px;
    line-height: 1.2;
    margin: 0;
  }

  .page-head p {
    margin-top: 10px;
    font-size: 14px;
    line-height: 1.6;
  }

  /* PÁGINAS DE ARTIGOS */

  .article-page {
    padding: 25px 14px 40px;
  }

  .article-header {
    margin-bottom: 22px;
  }

  .article-header h1 {
    font-size: 29px;
  }

  .prose {
    font-size: 15px;
  }

  .prose h2 {
    margin-top: 25px;
  }

  /* AVISO DE AFILIADOS */

  .affiliate-banner {
    gap: 9px;
    padding: 12px;
    margin: 18px 0;
    font-size: 12px;
    border-radius: 12px;
  }

  /* RODAPÉ */

  .site-footer {
    margin-top: 25px;
    padding: 30px 0 18px;
  }

  .footer-inner {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .footer-links {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    gap: 10px 16px;
    font-size: 13px;
  }

  .footer-brand {
    font-size: 19px;
  }

  .footer-brand img {
    width: 30px;
    height: 30px;
  }

  .footer-text {
    font-size: 13px;
  }

  .footer-legal {
    font-size: 11px;
    line-height: 1.6;
    padding-top: 15px;
    margin-top: 18px;
  }

  /* FORMULÁRIOS */

  input,
  select,
  textarea {
    width: 100%;
    min-height: 43px;
    padding: 10px 12px;
    font-size: 16px;
    border-radius: 10px;
  }

  /* TABELAS */

  table {
    display: block;
    width: 100%;
    overflow-x: auto;
    white-space: nowrap;
    -webkit-overflow-scrolling: touch;
  }

  /* ESTADOS VAZIOS E ERROS */

  .empty-state {
    padding: 22px 14px;
    font-size: 13px;
  }

  .error-page {
    padding: 55px 15px;
  }

  /* ESPAÇAMENTOS */

  .mt-4,
  .mb-4 {
    margin-top: 14px;
    margin-bottom: 14px;
  }
}

/* CELULARES PEQUENOS */

@media (max-width: 480px) {

  .container {
    padding-left: 15px;
    padding-right: 15px;
  }

  .page-head {
    padding-left: 20px;
    padding-right: 20px;
  }

  .product-grid,
  .article-grid {
    gap: 8px;
  }

  .product-body {
    padding: 7px;
  }

  .product-name {
    font-size: 10px;
  }

  .product-price {
    font-size: 13px;
  }

  .btn-buy {
    font-size: 9px;
  }

  .section-head h2 {
    font-size: 23px;
  }
}
`;

// ======================================================
// 5. FUNÇÕES GERAIS
// ======================================================

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function bySlug(list, slug) {
  return list.find(item => item.slug === slug) || null;
}

function categoryName(category) {
  return CATEGORIES[category] || "Outros";
}

function storeName(store) {
  return STORES[store] || "Loja";
}

function safeProductImages(product) {
  const images = Array.isArray(product.images) && product.images.length
    ? product.images
    : [product.image];

  return images.filter(image =>
    typeof image === "string" &&
    image.startsWith("/img/") &&
    !image.includes("..")
  );
}

// ======================================================
// 6. CABEÇALHO
// ======================================================

function header(active) {
  function navLink(path, label, key) {
    return `
      <a href="${path}" ${active === key ? 'class="active"' : ""}>
        ${label}
      </a>
    `;
  }

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="/" class="brand">
          <img src="/img/logo.png" alt="Tuppaw" width="120" height="45">
        </a>

        <nav class="nav">
          ${navLink("/", "Início", "home")}
          ${navLink("/produtos", "Produtos", "produtos")}
          ${navLink("/blog", "Artigos", "blog")}
          ${navLink("/sobre", "Sobre", "sobre")}
        </nav>
      </div>
    </header>
  `;
}

// ======================================================
// 7. RODAPÉ
// ======================================================

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <h3>🐾 Tuppaw</h3>
          <p class="footer-text">
            Tudo para quem faz parte da família.
            Dicas e produtos selecionados para cuidar melhor do seu pet.
          </p>
        </div>

        <div class="footer-links">
          <a href="/">Início</a>
          <a href="/produtos">Produtos</a>
          <a href="/blog">Artigos</a>
          <a href="/sobre">Sobre e divulgação</a>
        </div>
      </div>

      <div class="container footer-legal">
        Participamos de programas de afiliados. Podemos receber
        comissão pelas compras realizadas através dos nossos links,
        sem custo adicional para você.

        <br><br>
        © ${new Date().getFullYear()} Tuppaw.
        Todos os direitos reservados.
      </div>
    </footer>
  `;
}

// ======================================================
// 8. AVISO DE AFILIADOS
// ======================================================

function disclosure() {
  return `
    <aside class="affiliate-banner">
      <span aria-hidden="true">🤝</span>
      <p>
        Este site contém links para compras para você conhecer produtos.
        Alguns links podem gerar comissão para a Tuppaw, sem custo adicional.
      </p>
    </aside>
  `;
}

// ======================================================
// 9. ESTRUTURA HTML
// ======================================================

function layout(options) {
  return `<!DOCTYPE html>
  <html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(options.title)}</title>
    <meta name="description" content="${esc(options.description)}">
    <meta name="theme-color" content="#fff8f0">

    <meta property="og:site_name" content="Tuppaw">
    <meta property="og:title" content="${esc(options.title)}">
    <meta property="og:description" content="${esc(options.description)}">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

    <style>${CSS}</style>
  </head>

  <body>
    ${header(options.active)}

    <main>
      ${options.body}
    </main>

    ${footer()}
  </body>
  </html>`;
}

// ======================================================
// 10. IMAGENS DOS PRODUTOS
// ======================================================

function productMedia(product, detail = false) {
  const images = safeProductImages(product);

  if (!images.length) {
    return `<span class="image-placeholder" aria-hidden="true">${esc(product.emoji || "🐾")}</span>`;
  }

  if (!detail) {
    return `
      <img
        src="${esc(images[0])}"
        alt="${esc(product.name)}"
        loading="lazy"
        onerror="this.style.display='none';this.nextElementSibling.hidden=false"
      >

      <span class="image-placeholder" hidden>${esc(product.emoji || "🐾")}</span>
    `;
  }

  return images.map((image, index) => `
    <img
      src="${esc(image)}"
      alt="${esc(product.name)} - Foto ${index + 1}"
      class="${index === 0 ? "main-image" : ""}"
      loading="${index === 0 ? "eager" : "lazy"}"
      onerror="this.style.display='none'"
    >
  `).join("");
}

// ======================================================
// 11. CARD DE PRODUTO
// ======================================================

function productCard(product) {
  return `
    <article class="product-card">
      <a
        href="/produtos/${encodeURIComponent(product.slug)}"
        class="product-media"
        aria-label="${esc(product.name)}"
      >
        ${productMedia(product)}

        <span class="store-badge store-${esc(product.store)}">
          ${esc(storeName(product.store))}
        </span>
      </a>

      <div class="product-body">
        <p class="product-category">
          ${esc(categoryName(product.category))}
        </p>

        <h3 class="product-name">
          <a href="/produtos/${encodeURIComponent(product.slug)}">
            ${esc(product.name)}
          </a>
        </h3>

        <p class="product-desc">
          ${esc(product.description)}
        </p>

        <div class="product-footer">
          <span class="product-price">
            ${esc(product.price || "Consulte o preço")}
          </span>

          <a
            class="btn btn-buy"
            href="${esc(product.url)}"
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
          >
            Ver oferta ↗
          </a>
        </div>
      </div>
    </article>
  `;
}

// ======================================================
// 12. GRADE DE PRODUTOS
// ======================================================

function productGrid(products) {
  if (!products.length) {
    return `
      <div class="empty-state">
        Nenhum produto encontrado nesta categoria.
      </div>
    `;
  }

  return `
    <div class="product-grid">
      ${products.map(productCard).join("")}
    </div>
  `;
}

// ======================================================
// 13. CARD DE ARTIGO
// ======================================================

function articleCard(article) {
  return `
    <article class="article-card">
      <a
        href="/blog/${encodeURIComponent(article.slug)}"
        class="article-media"
      >
        ${esc(article.emoji || "🐾")}
      </a>

      <div class="article-body">
        <p class="article-meta">
          <span class="pill">${esc(article.category)}</span>
          ${esc(article.date)} · ${esc(article.reading)}
        </p>

        <h3 class="article-title">
          <a href="/blog/${encodeURIComponent(article.slug)}">
            ${esc(article.title)}
          </a>
        </h3>

        <p class="article-excerpt">
          ${esc(article.excerpt)}
        </p>

        <a
          href="/blog/${encodeURIComponent(article.slug)}"
          class="link-arrow"
        >
          Ler artigo →
        </a>
      </div>
    </article>
  `;
}

// ======================================================
// 14. PÁGINA INICIAL
// ======================================================

function homePage() {
  const featured = PRODUCTS.filter(product => product.featured);

  const body = `
    <section class="hero">
      <div class="container hero-inner">
        <div>
          <span class="eyebrow">
            Cães, gatos e muito carinho 🐾
          </span>

          <h1>
            Achados que seu pet
            <span>vai amar</span>,
            escolhidos com carinho.
          </h1>

          <p class="lead">
            Dicas práticas e produtos selecionados para
            deixar a rotina do seu pet mais confortável,
            saudável e feliz.
          </p>

          <a href="/produtos" class="btn btn-primary">
            Conhecer produtos
          </a>

          <a href="/blog" class="btn">
            Ler artigos
          </a>
        </div>

        <div class="hero-art" aria-hidden="true">
          <img src="/img/hero.png" alt="Cachorro e gato deitados juntos" width="400" height="400">
        </div>
      </div>
    </section>

    <div class="container">
      ${disclosure()}
    </div>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>Produtos em destaque</h2>
          <p>Escolhas para facilitar o dia a dia do seu pet.</p>
        </div>

        ${productGrid(featured.length ? featured : PRODUCTS)}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <h2>Últimos artigos</h2>
          <p>Informações e dicas para cuidar melhor dos seus animais.</p>
        </div>

        <div class="article-grid">
          ${[...ARTICLES].reverse().slice(0, 3).map(articleCard).join("")}
        </div>
      </div>
    </section>
  `;

  return layout({
    title: "Tuppaw — Produtos e dicas para pets",
    description: SITE.description,
    active: "home",
    body
  });
}

// ======================================================
// 15. CATÁLOGO DE PRODUTOS
// ======================================================

function productsPage(url) {
  const category = url.searchParams.get("categoria") || "";

  const filtered = category
    ? PRODUCTS.filter(product => product.category === category)
    : PRODUCTS;

  const categories = Object.entries(CATEGORIES)
    .filter(([key]) => PRODUCTS.some(product => product.category === key));

  const filters = `
    <div class="filters">
      <a href="/produtos" class="${!category ? "active" : ""}">
        Todos
      </a>

      ${categories.map(([key, label]) => `
        <a
          href="/produtos?categoria=${encodeURIComponent(key)}"
          class="${category === key ? "active" : ""}"
        >
          ${esc(label)}
        </a>
      `).join("")}
    </div>
  `;

  const body = `
    <div class="container page-head">
      <h1>Nosso catálogo</h1>
      <p>
        Produtos selecionados para deixar a vida
        dos seus pets ainda melhor.
      </p>
    </div>

    <section class="section">
      <div class="container">
        ${filters}
        ${productGrid(filtered)}
        ${disclosure()}
      </div>
    </section>
  `;

  return layout({
    title: "Catálogo de produtos — Tuppaw",
    description: "Confira os produtos selecionados para cães e gatos.",
    active: "produtos",
    body
  });
}

// ======================================================
// 16. PÁGINA INDIVIDUAL DO PRODUTO
// ======================================================

function productPage(product) {
  const images = productMedia(product, true);

  const related = PRODUCTS
    .filter(item =>
      item.category === product.category &&
      item.slug !== product.slug
    )
    .slice(0, 3);

  const tags = Array.isArray(product.tags) ? product.tags : [];

  const body = `
    <div class="container">
      <p style="padding-top:25px">
        <a href="/produtos">Produtos</a> /
        ${esc(categoryName(product.category))}
      </p>

      <div class="product-detail">
        <div class="product-detail-media">
          ${images}
        </div>

        <div>
          <span
            class="store-badge store-${esc(product.store)}"
            style="position:static;display:inline-block"
          >
            ${esc(storeName(product.store))}
          </span>

          <h1>${esc(product.name)}</h1>

          <p class="price-tag">
            ${esc(product.price || "Consulte o preço")}
          </p>

          <p>${esc(product.description)}</p>

          <a
            class="btn btn-primary"
            href="${esc(product.url)}"
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
          >
            Ver oferta na loja ↗
          </a>

          <ul class="tag-list">
            ${tags.map(tag => `<li>#${esc(tag)}</li>`).join("")}
          </ul>
        </div>
      </div>

      ${related.length ? `
        <section class="section">
          <div class="section-head">
            <h2>Você também pode gostar</h2>
          </div>

          ${productGrid(related)}
        </section>
      ` : ""}
    </div>
  `;

  return layout({
    title: product.name + " — Tuppaw",
    description: product.description,
    active: "produtos",
    body
  });
}

// ======================================================
// 17. PÁGINA DO BLOG
// ======================================================

function blogPage() {
  const body = `
    <div class="container page-head">
      <h1>Artigos</h1>
      <p>
        Guias e dicas para o bem-estar de cães e gatos.
      </p>
    </div>

    <section class="section">
      <div class="container">
        <div class="article-grid">
          ${[...ARTICLES].reverse().map(articleCard).join("")}
        </div>
      </div>
    </section>
  `;

  return layout({
    title: "Artigos sobre pets — Tuppaw",
    description: "Dicas práticas para cuidar dos seus pets.",
    active: "blog",
    body
  });
}

// ======================================================
// 18. CONTEÚDO DOS ARTIGOS
// ======================================================

function renderArticleBlock(block) {
  if (block.type === "h") {
    return `<h2>${esc(block.text)}</h2>`;
  }

  if (block.type === "quote") {
    return `<blockquote>${esc(block.text)}</blockquote>`;
  }

  if (block.type === "list") {
    return `
      <ul>
        ${(block.items || []).map(item =>
          `<li>${esc(item)}</li>`
        ).join("")}
      </ul>
    `;
  }

  return `<p>${esc(block.text)}</p>`;
}

// ======================================================
// 19. PÁGINA INDIVIDUAL DO ARTIGO
// ======================================================

function articlePage(article) {
  const next = ARTICLES
    .filter(item => item.slug !== article.slug)
    .slice(0, 2);

  const body = `
    <article class="container article-page">
      <header class="article-header">
        <p class="article-meta">
          <span class="pill">${esc(article.category)}</span>
          ${esc(article.date)} · ${esc(article.reading)} de leitura
        </p>

        <h1>${esc(article.title)}</h1>

        <p class="article-excerpt">
          ${esc(article.excerpt)}
        </p>

        ${disclosure()}
      </header>

      <div class="prose">
        ${(article.blocks || []).map(renderArticleBlock).join("")}
      </div>

      ${next.length ? `
        <section class="related">
          <h2>Continue lendo</h2>

          <div class="article-grid">
            ${next.map(articleCard).join("")}
          </div>
        </section>
      ` : ""}
    </article>
  `;

  return layout({
    title: article.title + " — Tuppaw",
    description: article.excerpt,
    active: "blog",
    body
  });
}

// ======================================================
// 20. PÁGINA SOBRE
// ======================================================

function aboutPage() {
  const body = `
    <article class="container article-page">
      <header class="article-header">
        <h1>Sobre a Tuppaw</h1>

        <p class="article-excerpt">
          Um espaço feito para quem quer cuidar melhor
          dos seus animais e encontrar produtos úteis
          para o dia a dia dos pets.
        </p>
      </header>

      <div class="prose">
        <h2>Como escolhemos os produtos</h2>

        <p>
          Cada item é selecionado considerando sua
          utilidade para a rotina do pet, as informações
          disponíveis e o preço em relação ao que oferece.
        </p>

        <h2>Divulgação de afiliados</h2>

        <p>
          Participamos de programas de afiliados do
          Mercado Livre e de outras lojas parceiras.
          Ao clicar em um link de produto e concluir
          a compra, podemos receber uma comissão.
        </p>

        <ul>
          <li>Você não paga nada a mais por isso.</li>
          <li>O preço final é definido pela loja.</li>
          <li>Os links de afiliados são identificados no site.</li>
        </ul>

        <h2>Preços e disponibilidade</h2>

        <p>
          Os valores mostrados no site são de referência
          e podem mudar sem aviso. Confira sempre o preço
          final diretamente na loja antes de comprar.
        </p>
      </div>
    </article>
  `;

  return layout({
    title: "Sobre — Tuppaw",
    description: "Conheça a Tuppaw.",
    active: "sobre",
    body
  });
}

// ======================================================
// 21. PÁGINA NÃO ENCONTRADA
// ======================================================

function notFoundPage() {
  const body = `
    <main class="container error-page">
      <p style="font-size:4rem">🐶</p>

      <h1>Página não encontrada</h1>

      <p>
        O endereço que você acessou não existe
        ou foi movido.
      </p>

      <a href="/" class="btn btn-primary">
        Voltar para o início
      </a>
    </main>
  `;

  return layout({
    title: "Página não encontrada — Tuppaw",
    description: "Página não encontrada.",
    active: "",
    body
  });
}

// ======================================================
// 22. RESPOSTA HTML
// ======================================================

function htmlResponse(body, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "x-content-type-options": "nosniff"
    }
  });
}

// ======================================================
// 23. ROTAS DO SITE
// ======================================================

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    let path = decodeURIComponent(url.pathname);

    if (path.length > 1 && path.endsWith("/")) {
      path = path.slice(0, -1);
    }

    if (path === "/") {
      return htmlResponse(homePage());
    }

    if (path === "/produtos") {
      return htmlResponse(productsPage(url));
    }

    if (path.startsWith("/produtos/")) {
      const slug = path.slice("/produtos/".length);
      const product = bySlug(PRODUCTS, slug);

      if (product) {
        return htmlResponse(productPage(product));
      }

      return htmlResponse(notFoundPage(), 404);
    }

    if (path === "/blog") {
      return htmlResponse(blogPage());
    }

    if (path.startsWith("/blog/")) {
      const slug = path.slice("/blog/".length);
      const article = bySlug(ARTICLES, slug);

      if (article) {
        return htmlResponse(articlePage(article));
      }

      return htmlResponse(notFoundPage(), 404);
    }

    if (path === "/sobre") {
      return htmlResponse(aboutPage());
    }

    return htmlResponse(notFoundPage(), 404);
  }
};
