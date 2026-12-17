export type DessertCategory = 'plyacky' | 'sets';

export interface DessertOption {
  id: string;
  label: string;
  price: number;
}

export interface Dessert {
  id: string;
  externalId?: number;
  title: string;
  category: DessertCategory;
  description: string;
  flavors?: string[];
  options: DessertOption[];
  imageUrl?: string;
  photoInProgress?: boolean;
}

export const BAKERY_PHONE = '+380 (68) 316-51-94';
export const BAKERY_PHONE_RAW = '+380683165194';
export const BAKERY_TELEGRAM = 'https://t.me/+380683165194';
export const BAKERY_VIBER = 'viber://chat?number=%2B380683165194';
export const BAKERY_INSTAGRAM =
  'https://www.instagram.com/yummy_bakery_._?gwpx=cmZsdmtzbXFuMTV3';

export const INITIAL_DESSERTS: Dessert[] = [
  {
    id: 'horishky',
    title: 'Горішки',
    category: 'sets',
    description:
      'Ніжне пісочне тісто та ганаш створюють затишну атмосферу та повертають у дитинство.',
    flavors: ['Вишня-мак', 'Фісташка', 'Фереро', 'Рафаелло'],
    options: [
      { id: 'h-20', label: '20 шт', price: 675 },
      { id: 'h-40', label: '40 шт', price: 1340 },
    ],
    imageUrl: '/images/horishky.jpg',
  },
  {
    id: 'mix-plyackiv',
    title: 'Мікс пляцків',
    category: 'plyacky',
    description:
      'Святковий асорті-набір чотирьох фірмових пляцків в одній подарунковій коробці.',
    flavors: ['Естерхазі', 'Сирник', 'Наполеон', 'Небесні ласощі'],
    options: [
      { id: 'mix-1300', label: '1300 г', price: 1400 },
      { id: 'mix-2700', label: '2700 г', price: 2700 },
    ],
    imageUrl: '/images/mix.jpg',
  },
  {
    id: 'syrnyk-z-makom',
    title: 'Пляцок «Сирник з маком»',
    category: 'plyacky',
    description:
      'Три шари насолоди: шоколадне тісто, сирна та макова начинка — ідеальне поєднання до вашого столу.',
    options: [
      { id: 'syr-1', label: '1 кг', price: 977 },
      { id: 'syr-1.5', label: '1.5 кг', price: 1465 },
    ],
    imageUrl: '/images/syrnyk.jpg',
  },
  {
    id: 'esterhazy',
    title: 'Пляцок «Естерхазі»',
    category: 'plyacky',
    description:
      'Коржі на меренговій основі з грецьким горіхом, ніжний крем з ромом — солодко і дуже смачно.',
    options: [
      { id: 'est-1', label: '1 кг', price: 1260 },
      { id: 'est-1.5', label: '1.5 кг', price: 1890 },
    ],
    imageUrl: '/images/esterhazy.jpg',
  },
  {
    id: 'napoleon',
    title: 'Пляцок «Наполеон»',
    category: 'plyacky',
    description:
      'Заварний крем зі згущеним молоком та 13 ідеальних коржів, незмінна класика.',
    options: [
      { id: 'nap-1', label: '1 кг', price: 750 },
      { id: 'nap-1.5', label: '1.5 кг', price: 1125 },
    ],
    imageUrl: '/images/napoleon.jpg',
  },
  {
    id: 'spartak',
    title: 'Пляцок «Небесні ласощі. Спартак»',
    category: 'plyacky',
    description:
      'Заварне тісто з шоколадним та сметанним кремом — сімейні посиденьки створені для нього.',
    options: [
      { id: 'spa-1', label: '1 кг', price: 1380 },
      { id: 'spa-1.5', label: '1.5 кг', price: 2070 },
    ],
    imageUrl: '/images/spartak.jpg',
  },
  {
    id: 'pampuhy',
    title: 'Пампухи',
    category: 'sets',
    description:
      'Пухкі різдвяні пампухи з різними начинками (набір від 6 шт, 77 грн/шт).',
    flavors: ['Вишня', 'Мак', 'Малиновий чизкейк', 'Нутелла', 'Фісташка'],
    options: [
      { id: 'pam-6', label: 'Набір 6 шт', price: 462 },
      { id: 'pam-12', label: 'Набір 12 шт', price: 924 },
    ],
    imageUrl: '/images/pampuhy.jpg',
  },
  {
    id: 'kartoplya',
    title: 'Тістечко «Картопля»',
    category: 'sets',
    description:
      'Кожен набір індивідуальний — з тими смаками, які оберете саме ви.',
    flavors: ['Чорний ліс', 'Фундук-маракуя', 'Баноффі', 'Фереро', 'Рафаелло'],
    options: [
      { id: 'kar-6', label: 'Набір 6 шт', price: 970 },
      { id: 'kar-10', label: 'Набір 10 шт', price: 1550 },
    ],
    photoInProgress: true,
  },
];
