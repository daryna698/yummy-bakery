import type { Review } from '../types/review';

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'ig-1',
    authorName: 'Клієнтка Yummy Bakery',
    productTitle: 'Чизкейк «Малина»',
    rating: 5,
    text: 'Щиро дякую за чизкейк, було дуже смачно, всім сподобався. Молодець, хай тобі усе вдається і Божої опіки у всіх твоїх починаннях.',
    bakeryReply:
      'Дякую за вашу довіру! Сподіваюся, що ви задоволені. Дякую за побажання, надзвичайно приємно. Ще раз вітаю Вас зі святом.',
    followUp: 'Так, задоволена.',
    source: 'instagram',
  },
  {
    id: 'ig-2',
    authorName: 'Клієнтка Yummy Bakery',
    productTitle: 'Святковий тортик',
    rating: 5,
    text: 'Дякую за тортик! Дуже милий та смачний. Одразу відчувається, що зроблений з любов’ю до своєї справи.',
    bakeryReply: 'Дякую!',
    source: 'instagram',
  },
  {
    id: 'ig-3',
    authorName: 'Клієнтка Yummy Bakery',
    productTitle: 'Тортик',
    rating: 5,
    text: 'Доброго дня. Тортик чудовий. Гостям дуже сподобався! Навіть не встигла сфотографувати, як його вже з’їли. Дякую за роботу! Рекомендую усім!',
    bakeryReply: 'Дякую за відгук! Рада, що вам сподобався.',
    source: 'instagram',
  },
  {
    id: 'ig-4',
    authorName: 'Клієнтка Yummy Bakery',
    productTitle: 'Чизкейк до дня народження',
    rating: 5,
    text: 'Чизкейк був дуже смачний. Імениннику дуже сподобалось. Дуже дякую!',
    source: 'instagram',
  },
];
