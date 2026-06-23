"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { Product, formatPrice } from "@/lib/types";
import { addToCart, toggleFavorite } from "@/lib/userData";
import { useToast } from "@/components/ToastProvider";
import styles from "./ProductCard.module.scss";

export function ProductCard({ product }: { product: Product }) {
  const { showToast } = useToast();

  const handleCart = () => {
    const result = addToCart(product.id);
    showToast(result.message, result.ok ? "success" : "error");
  };

  const handleFavorite = () => {
    const result = toggleFavorite(product.id);
    showToast(result.message, result.ok ? "success" : "error");
  };

  return (
    <article className={styles.card}>
      <Link href={`/catalog/${product.id}`} className={styles.imageWrap}>
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </Link>
      <div className={styles.body}>
        <Link href={`/catalog/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p>{product.description}</p>
        <strong>{formatPrice(product.price)}</strong>
        <div className={styles.actions}>
          <button className="button" onClick={handleCart}>
            <ShoppingCart size={18} />
            В корзину
          </button>
          <button className="button secondary" onClick={handleFavorite} title="В избранное">
            <Heart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
