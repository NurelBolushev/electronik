"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Favorite } from "@/lib/types";
import { getFavorites } from "@/lib/userData";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  const loadFavorites = () => setFavorites(getFavorites());

  useEffect(() => {
    loadFavorites();
    window.addEventListener("electronika-storage", loadFavorites);
    return () => window.removeEventListener("electronika-storage", loadFavorites);
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Избранное</h1>
        {favorites.length ? (
          <div className="grid product-grid">
            {favorites.map((favorite) => (
              <ProductCard key={favorite.id} product={favorite.product} />
            ))}
          </div>
        ) : (
          <div className="empty">В избранном пока пусто.</div>
        )}
      </div>
    </section>
  );
}
