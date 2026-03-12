export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  badge?: string
  outOfStock?: boolean
  highlight?: boolean
}

// ============================================
// IMAGENS COM BANNER "MAXIMA QUALIDADE" - para secao Frutas Fisicas Boas
// ============================================
const FRUIT_BANNERS = {
  kitsune: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7733d2f4-42b0-46ac-b0d1-86e6a7cc37e0-WrGfWGTA2qBWP50hRlQCx9BJe5GjE4.jpg",
  tiger: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/af2576fe-9eed-4c50-a793-58acc97d7b5f-Xe8bQWx9jYgQX2hUP2oMhvi4HhR7cJ.jpg",
  yeti: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7590630a-1de8-41fe-965d-dbf70d9f98a8-tF5tQvwitRL7i6RM6JfcbRk0AAbI6B.jpg",
  gas: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4dd904d0-4b90-44d6-b886-a867f0600e37-amuVxwunJei7p9petViTvYIGJZOmEZ.jpg",
  dough: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a61ece29-3404-422a-9a3d-9257ec735062-LrRjy4WzbQjLWYkYFDj1XGFpnEZFdv.jpg",
  trex: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/159d1e2a-fe75-41de-9cad-7c6e54edeb27-OepHUFC2UZo4XMIMeOW8YcNHNfRAci.jpg",
  pain: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/77fb93bb-0d7f-4e17-9e5b-0e2ebd380f3e-8da74k6pn4wqAYAMefP7FheQPOBQS5.jpg",
  buddha: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dfb1f536-19bb-4153-b69f-e641ddcb70cc-pj7JekgHYudwezR1rxg898CI97w45D.jpg",
  portal: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aaa6509f-16a6-4632-90b0-a7ccc9fba2fc-TaWbpxGZkbkizb79zhWuFhguP9dJ9m.jpg",
  mammoth: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c4cb3904-4795-44a8-86c5-b37fcc273984-1gOyadxMhjiGTnnDIXfFXBOIquts9J.jpg",
}

// ============================================
// ICONES QUADRADOS - para Contas PERM e outras secoes
// ============================================
const FRUIT_ICONS = {
  dragon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon-DQjRztl7.png-qSRcefWlRjx5zTeJZiTd8dzrqdQl2P.jpeg",
  kitsune: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kitsune-D6juAzPl.png-KS6AhKAO9wHcVQI4gJjULbkbMrwGbP.jpeg",
  buddha: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/buddha-DjfZeJ6w.png-LytElemC6r5e9HbbQvU5rAseDfT0y0.jpeg",
  dough: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dough-BUSB2Q3r.png-n12OVRh77qy6xHuSMWd9GRGRCyby5g.jpeg",
  control: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/control-CXlsC5Ns.png-YwLrmK2HveUb6OAVKK6rQI58RtuvG7.jpeg",
  blizzard: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blizzard-BD9oOcVG.png-40DGiyYqNgpGXqubPima84ntOf0pe8.jpeg",
  gas: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gas-DdyaKlvE.png-BAvRcseowtIxcJiUqauyNgXLHJofTZ.jpeg",
  portal: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/portal-ubDDH0cm.png-ZLv8GYr2CtB0jMeqjZl9Frkju9f7UW.jpeg",
  yeti: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yeti-DVdrIT7M.png-Ow1OTfmVRt3EDs4V8KdxvCp4L6GSy1.jpeg",
  rumble: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rumble-IZVtI6Us.png-FW0Whvq17fXK2iUYrZjCQ488iJ3Bd9.jpeg",
  venom: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/venom-8Y1pwsOw.png-qsqlcfENFFXEPQIC7NQWIjbnhH23NV.jpeg",
  tiger: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tiger-Cwy1mFlp.png-ooIwxmFDLpY50vOMuoh5vDGj7fVNjn.jpeg",
  mammoth: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mammoth-Dd4wwcBO.png-rnagSb6BHStTOMEMrFqQjQtbyKIirt.jpeg",
  light: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/light-K2z16YYR.png-QenLU1UeX9iJPpFOg9PKL0c368wZIn.jpeg",
  trex: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/trex-Cpq0TSje.png-6z0jQprkvZ38DGNUuJuZCqmmoKBOlD.jpeg",
  spirit: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/spirit-lQdas8ul.png-Fdi8NlxoqSUxpsHTLuEak1DH44ftVA.jpeg",
  shadow: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shadow-D9XNZ7uw.png-125WQZeoehP9eYG5CbqeWs8EyDmaZv.jpeg",
}

// ============================================
// BANNERS GODHUMAN (roxos)
// ============================================
const GODHUMAN_IMAGES = {
  god1mitica: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/godhuman-1mitica-qn69De6w-PBm5onvJM9ABDmuXGclonqERGm3a0u.png",
  god2miticas: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/godhuman-2miticas-CHOOZnO6-c00unh9a03kjUlQTdtutemhri0iyzl.png",
  god3miticas: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/product-3miticas-Cvh5s2kf-EiVlikqQ0B2QcSohsjLWiVsAO9L98a.png",
}

// ============================================
// BANNERS DE CATEGORIA
// ============================================
const CATEGORY_IMAGES = {
  miticaAleatoria: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/e2059bae-3762-42a3-b44a-f3c2e0b5af9e-G8axpEDDmjhhCvaOe6wfv1Zyk2FPSy.jpeg",
  mitica2: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/003189d0-c67b-4d95-9bb7-738ee22b9f76-KqS2rBcAY3mKwIXM7Xx6i86fe694R9.jpeg",
  mitica4: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9422647f-26a5-4d53-a390-efa3aa1b93ba-dgqEPpzthzgmyIr9wEwAbpUhUn6Lpi.jpeg",
  forge: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/acaba912-8031-4503-aed6-111d4b413bd0-7CCju3t0omHPg1FFd5YCEyUXF8ykzj.jpg",
  forge2: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fd1de345-4b4d-4ef9-b9f0-e17312f81fca-lKq27U5FknDN5Ly1k0CIs36zQCWV1n.jpg",
  gamepass: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/465d4415-8fbe-4957-9463-401c0c3cea10-h78Vpr3cr58VtVGioivcdKaUDPPINy.jpg",
  v4random: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/635c0a7f-72cf-44be-bfec-d86e52f4e31c-jaPS9f0vPtR4o3EDuBFmls3atD66mO.jpg",
  v4cyborg: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ba541cd0-be27-4ef4-9338-d64cbd433d3d-Ku75vJ2xlHi23IZn7Mda6MhHDuN3cv.jpg",
  v4angel: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c9bc2d7a-e011-413d-ad45-8b4711f8bed6-Wm37qApGbyb9IquU73RSOZD5UWJffh.jpg",
  brainrot: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a324c5bb-fb92-4b73-a60a-10e5d67ef5ff-WhLqSZuPSCwB8hRucVEjp8hFW8JMa5.jpeg",
  contaAleatoria: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/conta-aleatoria-BvSVKZlE-qJY8EKe1MaBc2zmQmOWbry8kIBbOi2.jpg",
}

// ============================================
// PRODUTOS
// ============================================

// FRUTAS FISICAS BOAS - usa banners com "MAXIMA QUALIDADE" (ordem igual ao original)
export const frutasFisicas: Product[] = [
  // Linha 1: KITSUNE, TIGER, YETI, GAS, DOUGH
  { id: "kitsune", name: "KITSUNE", price: 47.90, image: FRUIT_BANNERS.kitsune, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "tiger", name: "TIGER", price: 36.90, image: FRUIT_BANNERS.tiger, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "yeti", name: "YETI", price: 30.90, image: FRUIT_BANNERS.yeti, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "gas", name: "GAS", price: 26.90, image: FRUIT_BANNERS.gas, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "dough", name: "DOUGH", price: 32.37, image: FRUIT_BANNERS.dough, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  // Linha 2: T-REX, PAIN, BUDDHA, PORTAL, MAMMOTH
  { id: "trex", name: "T-REX", price: 27.17, image: FRUIT_BANNERS.trex, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "pain", name: "PAIN", price: 27.17, image: FRUIT_BANNERS.pain, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "buddha", name: "BUDDHA", price: 27.17, image: FRUIT_BANNERS.buddha, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "portal", name: "PORTAL", price: 27.17, image: FRUIT_BANNERS.portal, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
  { id: "mammoth", name: "MAMMOTH", price: 25.87, image: FRUIT_BANNERS.mammoth, category: "frutas-fisicas", badge: "MAXIMA QUALIDADE" },
]

// CONTAS PERMANENTES - usa icones quadrados (ordem igual ao original)
export const contasPerm: Product[] = [
  // Linha 1
  { id: "dragon-perm", name: "Conta Dragon PERM (Mythical)", price: 22.90, image: FRUIT_ICONS.dragon, category: "contas-perm" },
  { id: "kitsune-perm", name: "Conta Kitsune PERM (Mythical)", price: 24.90, image: FRUIT_ICONS.kitsune, category: "contas-perm", highlight: true },
  { id: "control-perm", name: "Conta Control PERM", price: 18.90, image: FRUIT_ICONS.control, category: "contas-perm" },
  // Linha 2
  { id: "spirit-perm", name: "Conta Spirit PERM", price: 17.90, image: FRUIT_ICONS.spirit, category: "contas-perm" },
  { id: "gas-perm", name: "Conta Gas PERM", price: 14.90, image: FRUIT_ICONS.gas, category: "contas-perm" },
  { id: "trex-perm", name: "Conta T-Rex PERM", price: 15.90, image: FRUIT_ICONS.trex, category: "contas-perm" },
  // Linha 3
  { id: "mammoth-perm", name: "Conta Mammoth PERM", price: 13.90, image: FRUIT_ICONS.mammoth, category: "contas-perm" },
  { id: "venom-perm", name: "Conta Venom PERM", price: 12.90, image: FRUIT_ICONS.venom, category: "contas-perm" },
  { id: "dough-perm", name: "Conta Dough PERM", price: 11.90, image: FRUIT_ICONS.dough, category: "contas-perm" },
  // Linha 4
  { id: "shadow-perm", name: "Conta Shadow PERM", price: 10.90, image: FRUIT_ICONS.shadow, category: "contas-perm" },
  { id: "portal-perm", name: "Conta Portal PERM", price: 8.90, image: FRUIT_ICONS.portal, category: "contas-perm" },
  { id: "buddha-perm", name: "Conta Buddha PERM", price: 8.90, image: FRUIT_ICONS.buddha, category: "contas-perm" },
  // Linha 5
  { id: "light-perm", name: "Conta Light PERM", price: 7.90, image: FRUIT_ICONS.light, category: "contas-perm" },
  { id: "yeti-perm", name: "Conta Yeti PERM", price: 6.90, image: FRUIT_ICONS.yeti, category: "contas-perm" },
  { id: "tiger-perm", name: "Conta Tiger PERM", price: 6.90, image: FRUIT_ICONS.tiger, category: "contas-perm" },
  // Linha 6
  { id: "blizzard-perm", name: "Conta Blizzard PERM", price: 6.00, image: FRUIT_ICONS.blizzard, category: "contas-perm" },
  { id: "rumble-perm", name: "Conta Rumble PERM", price: 6.00, image: FRUIT_ICONS.rumble, category: "contas-perm" },
]

// CONTAS GODHUMAN - usa banners roxos
export const contasGodhuman: Product[] = [
  { id: "god-1mitica", name: "Godhuman + 1 Mitica", price: 44.90, image: GODHUMAN_IMAGES.god1mitica, category: "godhuman" },
  { id: "god-2miticas", name: "Godhuman + 2 Miticas", price: 79.90, image: GODHUMAN_IMAGES.god2miticas, category: "godhuman" },
  { id: "god-3miticas", name: "Godhuman + 3 Miticas (MEGA PACK)", price: 101.90, image: GODHUMAN_IMAGES.god3miticas, category: "godhuman", highlight: true },
]

// CONTAS MITICA
export const contasMitica: Product[] = [
  { id: "1mitica", name: "CONTA COM 1 MITICA", price: 23.90, image: CATEGORY_IMAGES.miticaAleatoria, category: "mitica" },
  { id: "2mitica", name: "CONTA COM 2 MITICA", price: 27.90, image: CATEGORY_IMAGES.mitica2, category: "mitica" },
  { id: "3mitica", name: "CONTA COM 3 MITICA", price: 32.90, image: CATEGORY_IMAGES.mitica2, category: "mitica" },
  { id: "4mitica", name: "CONTA COM 4 MITICA", price: 37.90, image: CATEGORY_IMAGES.mitica4, category: "mitica", outOfStock: true },
  { id: "5mitica", name: "CONTA COM 5 MITICA", price: 44.90, image: CATEGORY_IMAGES.mitica4, category: "mitica", outOfStock: true },
]

// CONTAS V4
export const contasV4: Product[] = [
  { id: "ghoul-v4", name: "GODHUMAN + CDK + GHOUL V4 FULL", price: 57.90, image: CATEGORY_IMAGES.v4random, category: "v4" },
  { id: "shark-v4", name: "GODHUMAN + CDK + SHARK V4 FULL", price: 50.90, image: CATEGORY_IMAGES.v4random, category: "v4" },
  { id: "mink-v4", name: "GODHUMAN + CDK + MINK FULL", price: 50.90, image: CATEGORY_IMAGES.v4cyborg, category: "v4" },
  { id: "angel-v4", name: "GODHUMAN + CDK + ANGEL V4 FULL", price: 50.90, image: CATEGORY_IMAGES.v4angel, category: "v4" },
  { id: "random-v4", name: "GOD + CDK + V4 (ALEATORIO) FULL", price: 42.90, image: CATEGORY_IMAGES.v4random, category: "v4", outOfStock: true },
]

// CONTAS THE FORGE
export const contasForge: Product[] = [
  { id: "forge-anjo", name: "FORGE-LV50 + 50K COIN + RACA ANJO + PICARETA...", price: 26.90, image: CATEGORY_IMAGES.forge, category: "forge", outOfStock: true },
  { id: "forge-demon", name: "FORGE-LV50 + 50K COIN + RACA DEMON + PICARETA...", price: 26.90, image: CATEGORY_IMAGES.forge2, category: "forge" },
  { id: "forge-dwart", name: "FORGE-LV50 + 50K COIN + RACA DWART + PICARETA...", price: 22.40, image: CATEGORY_IMAGES.forge2, category: "forge" },
  { id: "forge-minotaur", name: "FORGE-LV50 + 50K COIN + RACA MINOTAUR + PICARET...", price: 22.40, image: CATEGORY_IMAGES.forge2, category: "forge" },
  { id: "forge-shadow", name: "FORGE-LV50 + 50K COIN + RACA SHADOW + PICARETA...", price: 23.40, image: CATEGORY_IMAGES.forge, category: "forge", outOfStock: true },
  { id: "forge-dragonborn", name: "FORGE-LV50 + 50K COIN + RACA DRAGONBORN +...", price: 22.40, image: CATEGORY_IMAGES.forge2, category: "forge" },
]

// BRAINROTS VIP
export const brainrotsVip: Product[] = [
  { id: "brain-100m", name: "BRAINROT DE 100M/s a 150M/s [ALEATORIO]", price: 59.90, image: CATEGORY_IMAGES.brainrot, category: "brainrot-vip" },
  { id: "brain-200m", name: "BRAINROT DE 200M/s a 250M/s [ALEATORIO]", price: 89.90, image: CATEGORY_IMAGES.brainrot, category: "brainrot-vip" },
  { id: "brain-300m", name: "BRAINROT DE 300M/s a 350M/s [ALEATORIO]", price: 108.90, image: CATEGORY_IMAGES.brainrot, category: "brainrot-vip" },
  { id: "brain-400m", name: "BRAINROT DE 400M/s a 450M/s [ALEATORIO]", price: 139.90, image: CATEGORY_IMAGES.brainrot, category: "brainrot-vip" },
  { id: "brain-super", name: "BRAINROT DE SUPER RARO DE 1B/S PRA CIMA", price: 419.90, image: CATEGORY_IMAGES.brainrot, category: "brainrot-vip", highlight: true },
]

// BRAINROTS 10M
export const brainrots10m: Product[] = [
  { id: "brain-10m", name: "BRAINROT SECRETO DE 10M/s [ALEATORIO]", price: 32.50, image: CATEGORY_IMAGES.brainrot, category: "brainrot-10m" },
  { id: "brain-20m", name: "BRAINROT DE 20M/s a 50M/s [ALEATORIO]", price: 36.99, image: CATEGORY_IMAGES.brainrot, category: "brainrot-10m" },
  { id: "brain-50m", name: "BRAINROT SECRETO DE 50M/s a 100M/s [ALEATORIO]", price: 49.90, image: CATEGORY_IMAGES.brainrot, category: "brainrot-10m", highlight: true },
]

// GAMEPASS
export const gamepass: Product[] = [
  { id: "gamepass-notificador", name: "NOTIFICADOR DE FRUTAS (GAMEPASS)", price: 124.80, image: CATEGORY_IMAGES.gamepass, category: "gamepass" },
  { id: "gamepass-storage", name: "+1 ESPACO FRUTA (GAMEPASS)", price: 29.57, image: CATEGORY_IMAGES.gamepass, category: "gamepass" },
  { id: "gamepass-darkblade", name: "DARK BLADE (GAMEPASS)", price: 71.57, image: CATEGORY_IMAGES.gamepass, category: "gamepass" },
  { id: "gamepass-maestria", name: "2x MAESTRIA (GAMEPASS)", price: 30.57, image: CATEGORY_IMAGES.gamepass, category: "gamepass" },
  { id: "gamepass-money", name: "2x MONEY (GAMEPASS)", price: 30.57, image: CATEGORY_IMAGES.gamepass, category: "gamepass" },
  { id: "gamepass-drop", name: "2x DROP (GAMEPASS)", price: 26.57, image: CATEGORY_IMAGES.gamepass, category: "gamepass" },
]

// SANGUINE ART
export const sanguineArt: Product = {
  id: "sanguine",
  name: "GOD + SANGUINE + CDK + 2800 + 99% MITICA",
  price: 50.90,
  image: CATEGORY_IMAGES.mitica4,
  category: "sanguine"
}

// CONTAS ALEATORIAS
export const contasAleatorias: Product[] = [
  { id: "conta-aleatoria-1", name: "Conta Aleatoria (Surpresa!)", price: 22.90, image: CATEGORY_IMAGES.contaAleatoria, category: "conta-aleatoria" },
]

// ============================================
// TESTIMONIALS E NOTIFICACOES
// ============================================

export interface Testimonial {
  quote: string
  name: string
  verified: boolean
  stars: number
}

export const testimonials: Testimonial[] = [
  { quote: "Melhor loja que ja comprei! Entrega super rapida.", name: "Lucas Silva", verified: true, stars: 5 },
  { quote: "Adorei! Voltarei a comprar.", name: "Beatriz Farias", verified: true, stars: 5 },
  { quote: "Chegou no mesmo dia!", name: "Rafael Monteiro", verified: true, stars: 5 },
  { quote: "Produto excelente e veio rapido.", name: "Larissa Duarte", verified: true, stars: 5 },
  { quote: "Entrega super rapida, tudo certo!", name: "Joao Martins", verified: true, stars: 5 },
  { quote: "Recomendo demais, confiavel!", name: "Ana Costa", verified: true, stars: 5 },
  { quote: "Comprei 3 vezes, sempre perfeito.", name: "Pedro Oliveira", verified: true, stars: 5 },
]

export const liveNotifications = [
  { name: "Jorge Oliveira", product: "KITSUNE FISICA" },
  { name: "Bruno Costa", product: "DRAGON PERMANENTE" },
  { name: "Maria Santos", product: "KITSUNE PERM" },
  { name: "Carlos Lima", product: "GODHUMAN + 3 MITICAS" },
  { name: "Ana Ferreira", product: "BUDDHA PERM" },
  { name: "Lucas Pereira", product: "RACA V4 CYBORG FULL" },
  { name: "Thiago Ramos", product: "CONTA THE FORGE" },
  { name: "Juliana Alves", product: "BRAINROT 100M/s" },
]
