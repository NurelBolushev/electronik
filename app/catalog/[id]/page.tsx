"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { getProductById } from "@/lib/products";
import { formatPrice } from "@/lib/types";
import { addToCart, toggleFavorite } from "@/lib/userData";
import { useToast } from "@/components/ToastProvider";
import styles from "./product.module.scss";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  const { showToast } = useToast();

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty">Товар не найден.</div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className={`container ${styles.layout}`}>
        <div className={styles.imageWrap}>
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className={styles.info}>
          <Link href="/catalog" className="muted">
            Назад в каталог
          </Link>
          <h1>{product.name}</h1>
          <strong>{formatPrice(product.price)}</strong>
          <p>{product.description}</p>
          <div className={styles.actions}>
            <button
              className="button"
              onClick={() => {
                const result = addToCart(product.id);
                showToast(result.message, result.ok ? "success" : "error");
              }}
            >
              <ShoppingCart size={18} />
              Добавить в корзину
            </button>
            <button
              className="button secondary"
              onClick={() => {
                const result = toggleFavorite(product.id);
                showToast(result.message, result.ok ? "success" : "error");
              }}
            >
              <Heart size={18} />
              В избранное
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
