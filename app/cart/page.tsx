"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CartItem, formatPrice } from "@/lib/types";
import {
  clearCart,
  getCartItems,
  removeFromCart,
  updateCartQuantity
} from "@/lib/userData";
import { useToast } from "@/components/ToastProvider";
import styles from "./cart.module.scss";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const { showToast } = useToast();

  const loadCart = () => setItems(getCartItems());

  useEffect(() => {
    loadCart();
    window.addEventListener("electronika-storage", loadCart);
    return () => window.removeEventListener("electronika-storage", loadCart);
  }, []);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity * item.product.price, 0),
    [items]
  );

  const updateQuantity = (item: CartItem, quantity: number) => {
    const result = updateCartQuantity(item.product_id, quantity);
    showToast(result.message, "success");
    loadCart();
  };

  const removeItem = (productId: string) => {
    const result = removeFromCart(productId);
    showToast(result.message, "success");
    loadCart();
  };

  const checkout = () => {
    if (!items.length) return;
    const result = clearCart();
    showToast(result.message, "success");
    loadCart();
  };

  return (
    <section className="section">
      <div className={`container ${styles.layout}`}>
        <div>
          <h1 className="section-title">Корзина</h1>
          {items.length ? (
            <div className={styles.list}>
              {items.map((item) => (
                <article className={styles.item} key={item.id}>
                  <div className={styles.imageWrap}>
                    <Image
                      src={item.product.image_url}
                      alt={item.product.name}
                      fill
                      sizes="120px"
                    />
                  </div>
                  <div>
                    <h3>{item.product.name}</h3>
                    <p>{formatPrice(item.product.price)}</p>
                  </div>
                  <div className={styles.qty}>
                    <button
                      onClick={() => updateQuantity(item, item.quantity - 1)}
                      title="Уменьшить"
                    >
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item, item.quantity + 1)}
                      title="Увеличить"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    className={styles.remove}
                    onClick={() => removeItem(item.product_id)}
                    title="Удалить"
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">Корзина пуста.</div>
          )}
        </div>
        <aside className={styles.summary}>
          <h2>Итого</h2>
          <strong>{formatPrice(total)}</strong>
          <button className="button" disabled={!items.length} onClick={checkout}>
            Оформить заказ
          </button>
        </aside>
      </div>
    </section>
  );
}
