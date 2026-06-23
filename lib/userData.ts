"use client";

import { CartItem, Favorite } from "@/lib/types";
import { getProductById } from "@/lib/products";

const cartKey = "electronika-cart";
const favoriteKey = "electronika-favorites";

type StoredCartItem = {
  product_id: string;
  quantity: number;
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("electronika-storage"));
}

export function getCartItems(): CartItem[] {
  return readJson<StoredCartItem[]>(cartKey, [])
    .map((item) => {
      const product = getProductById(item.product_id);
      if (!product) return null;

      return {
        id: item.product_id,
        product_id: item.product_id,
        quantity: item.quantity,
        product
      };
    })
    .filter(Boolean) as CartItem[];
}

export function addToCart(productId: string) {
  const product = getProductById(productId);
  if (!product) {
    return { ok: false, message: "Товар не найден" };
  }

  const items = readJson<StoredCartItem[]>(cartKey, []);
  const existing = items.find((item) => item.product_id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ product_id: productId, quantity: 1 });
  }

  writeJson(cartKey, items);
  return { ok: true, message: "Товар добавлен в корзину" };
}

export function updateCartQuantity(productId: string, quantity: number) {
  const items = readJson<StoredCartItem[]>(cartKey, [])
    .map((item) => (item.product_id === productId ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);

  writeJson(cartKey, items);
  return { ok: true, message: "Корзина обновлена" };
}

export function removeFromCart(productId: string) {
  const items = readJson<StoredCartItem[]>(cartKey, []).filter(
    (item) => item.product_id !== productId
  );

  writeJson(cartKey, items);
  return { ok: true, message: "Товар удален" };
}

export function clearCart() {
  writeJson(cartKey, []);
  return { ok: true, message: "Заказ оформлен" };
}

export function getFavorites(): Favorite[] {
  return readJson<string[]>(favoriteKey, [])
    .map((productId) => {
      const product = getProductById(productId);
      if (!product) return null;

      return {
        id: productId,
        product_id: productId,
        product
      };
    })
    .filter(Boolean) as Favorite[];
}

export function toggleFavorite(productId: string) {
  const product = getProductById(productId);
  if (!product) {
    return { ok: false, message: "Товар не найден" };
  }

  const ids = readJson<string[]>(favoriteKey, []);
  const exists = ids.includes(productId);
  const nextIds = exists ? ids.filter((id) => id !== productId) : [...ids, productId];

  writeJson(favoriteKey, nextIds);
  return {
    ok: true,
    message: exists ? "Удалено из избранного" : "Добавлено в избранное"
  };
}
