export type Locale = 'en' | 'id';

export interface StoryChapter {
  id: string;
  start: number;
  end: number;
  era: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  note: Record<Locale, string>;
}

export interface RecipeElement {
  id: string;
  order: string;
  swatch: 'red' | 'white' | 'green' | 'gold';
  name: string;
  role: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'flatbreads',
    start: 0,
    end: 15,
    era: '~500 BCE',
    title: { en: 'Ancient Flatbreads', id: 'Roti Pipih Kuno' },
    subtitle: {
      en: 'Long ago, people baked flatbreads with simple toppings.',
      id: 'Dahulu kala, orang memanggang roti pipih dengan topping sederhana.',
    },
    note: {
      en: 'Mediterranean bakers slid leavened wheat rounds into wood-fired clay ovens brushed with olive oil, sea salt, and wild herbs.',
      id: 'Para pembuat roti Mediterania memanggang adonan gandum di oven tanah liat dengan minyak zaitun, garam laut, dan herba liar.',
    },
  },
  {
    id: 'voyage',
    start: 16,
    end: 31,
    era: '1500s',
    title: { en: 'Tomatoes Cross the Sea', id: 'Pelayaran Tomat ke Naples' },
    subtitle: {
      en: 'Then tomatoes crossed the sea to Naples.',
      id: 'Lalu buah tomat menyeberangi lautan menuju Naples.',
    },
    note: {
      en: 'Brought from the Americas, tomatoes thrived in the volcanic soil of Mount Vesuvius and transformed Neapolitan street food.',
      id: 'Dibawa dari benua Amerika, tomat tumbuh subur di tanah vulkanik Gunung Vesuvius dan mengubah kuliner jalanan Naples.',
    },
  },
  {
    id: 'naples',
    start: 32,
    end: 47,
    era: '1800s',
    title: { en: 'Naples & The Pizzaiolo', id: 'Naples & Seni Pizzaiolo' },
    subtitle: {
      en: 'In Naples, pizza became a serious craft.',
      id: 'Di Naples, pizza menjadi sebuah seni yang serius.',
    },
    note: {
      en: 'Hand-stretched dough, crushed San Marzano tomatoes, and ninety seconds in a blistering stone oven defined the Neapolitan standard.',
      id: 'Adonan yang ditarik tangan, tomat San Marzano hancur, dan 90 detik di oven batu panas melahirkan standar asli Naples.',
    },
  },
  {
    id: 'queen-1889',
    start: 48,
    end: 68,
    era: '1889',
    title: { en: 'Made for a Queen', id: 'Dibuat untuk Seorang Ratu' },
    subtitle: {
      en: 'In 1889, the Margherita was made for a queen.',
      id: 'Pada 1889, Pizza Margherita dibuat khusus untuk seorang ratu.',
    },
    note: {
      en: 'Raffaele Esposito honored Queen Margherita of Savoy with tomato, mozzarella, and basil—mirroring the Italian tricolor.',
      id: 'Raffaele Esposito menyajikan penghormatan untuk Ratu Margherita dengan tomat, mozzarella, dan basil—tiga warna bendera Italia.',
    },
  },
  {
    id: 'america',
    start: 69,
    end: 82,
    era: '1890s',
    title: { en: 'Across the Atlantic', id: 'Menyeberang ke Amerika' },
    subtitle: {
      en: 'Italian immigrants carried it to America.',
      id: 'Para imigran Italia membawanya menyeberang ke Amerika.',
    },
    note: {
      en: 'Southern Italian families brought starter doughs and oven traditions across the ocean into New York’s Little Italy.',
      id: 'Keluarga imigran Italia Selatan membawa tradisi adonan dan resep kampung halaman ke kawasan Little Italy, New York.',
    },
  },
  {
    id: 'lombardis',
    start: 83,
    end: 97,
    era: '1905',
    title: { en: 'Coal Ovens of New York', id: 'Oven Batu Bara New York' },
    subtitle: {
      en: 'Coal-oven pizzerias lit up New York City.',
      id: 'Oven batu bara menyala di jantung kota New York.',
    },
    note: {
      en: 'Gennaro Lombardi licensed America’s first pizzeria at 53½ Spring Street, introducing crisp coal-fired pies to the city.',
      id: 'Gennaro Lombardi membuka pizzeria berlisensi pertama di Amerika di Spring Street, memikat warga kota dengan pizza panggang batu bara.',
    },
  },
  {
    id: 'worldwide',
    start: 98,
    end: 119,
    era: 'Today',
    title: { en: 'Loved Worldwide', id: 'Dicintai Seluruh Dunia' },
    subtitle: {
      en: 'And the world fell in love, one slice at a time.',
      id: 'Dan seluruh dunia pun jatuh cinta, sepotong demi sepotong.',
    },
    note: {
      en: 'From Naples to Tokyo, São Paulo to Jakarta, the Margherita remains the timeless benchmark of every great wood-fired kitchen.',
      id: 'Dari Naples hingga Tokyo, São Paulo hingga Jakarta, Margherita tetap menjadi tolok ukur abadi setiap dapur pizza terbaik.',
    },
  },
];

export const RECIPE_ELEMENTS: RecipeElement[] = [
  {
    id: 'tomato',
    order: '01',
    swatch: 'red',
    name: 'San Marzano',
    role: { en: 'Red of the Flag', id: 'Warna Merah Bendera' },
    description: {
      en: 'Volcanic-soil crushed tomatoes representing the red of Italy, seasoned only with sea salt.',
      id: 'Tomat tanah vulkanik Vesuvius yang dihancurkan segar dengan sedikit garam laut.',
    },
  },
  {
    id: 'mozzarella',
    order: '02',
    swatch: 'white',
    name: 'Mozzarella di Bufala',
    role: { en: 'White of the Flag', id: 'Warna Putih Bendera' },
    description: {
      en: 'Fresh milky white islands melted softly over blistering stone without drowning the sauce.',
      id: 'Keju segar lembut yang meleleh menjadi pulau putih di atas saus tomat.',
    },
  },
  {
    id: 'basil',
    order: '03',
    swatch: 'green',
    name: 'Sweet Basil',
    role: { en: 'Green of the Flag', id: 'Warna Hijau Bendera' },
    description: {
      en: 'Whole aromatic green leaves completing the Italian tricolor with a bright herbal finish.',
      id: 'Daun basil segar utuh yang melengkapi tiga warna Italia dengan aroma harum.',
    },
  },
  {
    id: 'dough',
    order: '04',
    swatch: 'gold',
    name: '48h Tipo 00 Dough',
    role: { en: '485°C · 90 Seconds', id: '485°C · 90 Detik' },
    description: {
      en: 'Slow-fermented flour, water, and sea salt baked at 485°C for an airy, leopard-spotted crust.',
      id: 'Fermentasi lambat tepung Tipo 00, air, dan garam laut untuk pinggiran renyah mengembang.',
    },
  },
];
