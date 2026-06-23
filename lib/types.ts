export type Category =
  | "smartphones"
  | "laptops"
  | "audio"
  | "wearables"
  | "accessories";

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image_url: string;
  created_at: string;
};

export type CartItem = {
  id: string;
  product_id: string;
  quantity: number;
  product: Product;
};

export type Favorite = {
  id: string;
  product_id: string;
  product: Product;
};

export const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "Все категории" },
  { value: "smartphones", label: "Смартфоны" },
  { value: "laptops", label: "Ноутбуки" },
  { value: "audio", label: "Аудио" },
  { value: "wearables", label: "Гаджеты" },
  { value: "accessories", label: "Аксессуары" }
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "KGS",
    maximumFractionDigits: 0
  }).format(value);
