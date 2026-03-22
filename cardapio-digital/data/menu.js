/**
 * Dados do cardápio — edite este arquivo para personalizar outro estabelecimento.
 * Todos os textos e valores são consumidos por js/script.js
 *
 * Pastas na raiz do cardapio-digital/ (ao lado de index.html):
 * - foods/  → fotos dos pratos (veja o campo image de cada produto)
 * - icons/  → ícones PNG da interface + chipIcon nas categorias
 * - logo/   → logotipo (store.logo)
 */
window.MENU_DATA = {
  /** Ícones em icons/ — usados nos botões, contato e chips de categoria */
  assets: {
    icons: {
      whatsapp: "icons/whatsapp.png",
      instagram: "icons/instagram.png",
      mapPin: "icons/location.png",
      hours: "icons/relogio.png",
    },
  },

  store: {
    name: "Black Burger House",
    slogan: "Sabor urbano. Carne no ponto. Zero enrolação.",
    description:
      "Hambúrgueres artesanais, smash crocante e molhos da casa — feitos para quem leva comida a sério, sem perder o clima de rua.",
    /** Logotipo (deixe "" para usar só o texto BB + nome) */
    logo: "logo/logo.png",
    /** Hero — se falhar, o JS usa assets/images/hero-burger.svg */
    heroImage: "foods/hamburguer 2.png",
  },

  categories: [
    { id: "todos", label: "Todos", slug: "todos", chipIcon: "" },
    {
      id: "hamburgueres",
      label: "Hambúrgueres",
      slug: "hamburgueres",
      chipIcon: "icons/x-burger.png",
    },
    { id: "combos", label: "Combos", slug: "combos", chipIcon: "icons/potato-chips.png" },
    { id: "bebidas", label: "Bebidas", slug: "bebidas", chipIcon: "icons/mai-tai.png" },
    {
      id: "adicionais",
      label: "Adicionais",
      slug: "adicionais",
      chipIcon: "icons/potato-chips.png",
    },
    {
      id: "sobremesas",
      label: "Sobremesas",
      slug: "sobremesas",
      chipIcon: "icons/dessert.png",
    },
  ],

  products: [
    {
      id: "p1",
      categoryId: "hamburgueres",
      name: "Smash Classic",
      description: "Dois smashes, queijo americano, picles e molho da casa no pão brioche.",
      price: 36.9,
      image: "foods/hamburguer 1.png",
      badges: ["bestseller"],
    },
    {
      id: "p2",
      categoryId: "hamburgueres",
      name: "Double Bacon House",
      description: "Dois blends, bacon crocante, cheddar e cebola caramelizada.",
      price: 42.9,
      image: "foods/hamburguer 2.png",
      badges: ["promo"],
    },
    {
      id: "p3",
      categoryId: "hamburgueres",
      name: "Black Cheddar Melt",
      description: "Blend 180g, cheddar duplo derretido e maionese trufada.",
      price: 39.9,
      image: "foods/hamburguer 3.jpg",
      badges: [],
    },
    {
      id: "p4",
      categoryId: "hamburgueres",
      name: "Spicy Smoke",
      description: "Smash apimentado, pepper jack, barbecue defumado e jalapeño.",
      price: 38.9,
      image: "foods/hamburguer 4.jpg",
      badges: [],
    },
    {
      id: "p5",
      categoryId: "hamburgueres",
      name: "House Veggie",
      description: "Hambúrguer de cogumelos e grão-de-bico, rúcula e pesto da casa.",
      price: 34.9,
      image: "foods/hamburguer 1.png",
      badges: [],
    },
    {
      id: "p6",
      categoryId: "combos",
      name: "Combo Insano",
      description: "Smash Classic + Fries Supreme + Coca-Cola lata.",
      price: 52.9,
      image: "foods/batata.jpg",
      badges: ["bestseller", "promo"],
    },
    {
      id: "p7",
      categoryId: "combos",
      name: "Combo Double House",
      description: "Double Bacon House + onion rings + refrigerante lata.",
      price: 59.9,
      image: "foods/batata 2.jpg",
      badges: [],
    },
    {
      id: "p8",
      categoryId: "combos",
      name: "Combo Família",
      description: "2 hambúrgueres à escolha + batata grande + 4 refrigerantes.",
      price: 118.9,
      image: "foods/hamburguer 3.jpg",
      badges: [],
    },
    {
      id: "p9",
      categoryId: "bebidas",
      name: "Coca-Cola Lata",
      description: "350 ml gelada.",
      price: 6.9,
      image: "foods/coca.jpg",
      badges: [],
    },
    {
      id: "p10",
      categoryId: "bebidas",
      name: "Guaraná Antarctica",
      description: "350 ml.",
      price: 6.5,
      image: "foods/refrigerante.jpg",
      badges: [],
    },
    {
      id: "p11",
      categoryId: "bebidas",
      name: "Água com gás",
      description: "500 ml.",
      price: 5.5,
      image: "foods/cafe.jpg",
      badges: [],
    },
    {
      id: "p12",
      categoryId: "bebidas",
      name: "Limonada da casa",
      description: "Copo 400 ml — limão siciliano e hortelã.",
      price: 12.9,
      image: "foods/refrigerante.jpg",
      badges: [],
    },
    {
      id: "p13",
      categoryId: "adicionais",
      name: "Fries Supreme",
      description: "Batata rústica com cheddar, bacon e cebolinha.",
      price: 24.9,
      image: "foods/batata.jpg",
      badges: ["bestseller"],
    },
    {
      id: "p14",
      categoryId: "adicionais",
      name: "Onion Rings",
      description: "Porção crocante com molho barbecue.",
      price: 18.9,
      image: "foods/batata 2.jpg",
      badges: [],
    },
    {
      id: "p15",
      categoryId: "adicionais",
      name: "Nuggets da casa",
      description: "6 unidades com molho honey mustard.",
      price: 22.9,
      image: "foods/batata.jpg",
      badges: [],
    },
    {
      id: "p16",
      categoryId: "adicionais",
      name: "Blend extra",
      description: "Discos smash adicionais (2 un.).",
      price: 16.9,
      image: "foods/hamburguer 4.jpg",
      badges: [],
    },
    {
      id: "p17",
      categoryId: "sobremesas",
      name: "Brownie da Casa",
      description: "Com calda quente de chocolate e flor de sal.",
      price: 16.9,
      image: "foods/brownie.jpg",
      badges: ["bestseller"],
    },
    {
      id: "p18",
      categoryId: "sobremesas",
      name: "Milkshake Oreo",
      description: "400 ml — creme, biscoito e chantilly.",
      price: 19.9,
      image: "foods/milkshake.jpg",
      badges: [],
    },
    {
      id: "p19",
      categoryId: "sobremesas",
      name: "Petit churros",
      description: "5 unidades com doce de leite.",
      price: 14.9,
      image: "foods/tiramissu.jpg",
      badges: [],
    },
  ],

  /** Destaques da casa — IDs dos produtos em `products` */
  highlightIds: ["p1", "p3", "p13", "p17"],

  /** Blocos da seção promoções (podem espelhar combos ou campanhas) */
  promotions: [
    {
      id: "promo1",
      title: "Terça do Smash",
      subtitle: "Segundo Smash Classic com 25% OFF no app do balcão.",
      priceFrom: 27.9,
      productRefId: "p1",
      accent: "gold",
    },
    {
      id: "promo2",
      title: "Combo Insano",
      subtitle: "O favorito da galera — completo e com preço fechado.",
      priceFrom: 52.9,
      productRefId: "p6",
      accent: "ember",
    },
  ],

  about: {
    title: "Sobre a Black Burger House",
    paragraphs: [
      "Nascemos na esquina de um bairro que não para — entre estúdios, botecos e a cidade acordada. A ideia é simples: carne de qualidade, técnica de smash e ingredientes que a gente também come em casa.",
      "Aqui não tem firula: é fogo alto, queijo derretendo e pão que aguenta o tranco. Se você curte hambúrguer com personalidade e atendimento direto, já sabe onde bater.",
    ],
  },

  contact: {
    whatsappE164: "5511987654321",
    whatsappDisplay: "(11) 98765-4321",
    instagramHandle: "@blackburgerhouse",
    instagramUrl: "https://instagram.com/blackburgerhouse",
    address: "Rua das Quitandas, 450 — Pinheiros, São Paulo · SP",
    mapsUrl: "https://maps.google.com/?q=Pinheiros+Sao+Paulo",
    hours: [
      { days: "Seg — Qui", time: "18h — 23h" },
      { days: "Sex — Sáb", time: "18h — 00h" },
      { days: "Domingo", time: "17h — 22h" },
    ],
  },
};
