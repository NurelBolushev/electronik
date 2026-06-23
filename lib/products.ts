import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    price: 119900,
    description:
      "Флагманский смартфон с ярким OLED-дисплеем, мощным процессором и профессиональной камерой.",
    category: "smartphones",
    image_url:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
    created_at: "2026-06-01T10:00:00.000Z"
  },
  {
    id: "macbook-air-m3",
    name: "MacBook Air M3",
    price: 149900,
    description:
      "Тонкий ноутбук для учебы, работы и монтажа с высокой автономностью и быстрым чипом.",
    category: "laptops",
    image_url:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    created_at: "2026-05-24T10:00:00.000Z"
  },
  {
    id: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    price: 38900,
    description:
      "Беспроводные наушники с активным шумоподавлением, чистым звучанием и удобной посадкой.",
    category: "audio",
    image_url:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80",
    created_at: "2026-05-12T10:00:00.000Z"
  },
  {
    id: "apple-watch-series-9",
    name: "Apple Watch Series 9",
    price: 49900,
    description:
      "Умные часы для здоровья, спорта, уведомлений и повседневных задач.",
    category: "wearables",
    image_url:
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
    created_at: "2026-04-28T10:00:00.000Z"
  },
  {
    id: "anker-gan-charger-65w",
    name: "Anker GaN Charger 65W",
    price: 6900,
    description:
      "Компактная быстрая зарядка для телефона, планшета и ноутбука.",
    category: "accessories",
    image_url:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    created_at: "2026-04-14T10:00:00.000Z"
  },

    {
    id: "1",
    name: "Anker GaN Charger 65W",
    price: 6900,
    description:
      "Компактная быстрая зарядка для телефона, планшета и ноутбука.",
    category: "accessories",
    image_url:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    created_at: "2026-04-14T10:00:00.000Z"
  }
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id) || null;
}
