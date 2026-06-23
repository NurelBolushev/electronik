"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { categories, Category } from "@/lib/types";
import styles from "./catalog.module.scss";

type Sort = "new" | "cheap" | "expensive";

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sort, setSort] = useState<Sort>("new");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return [...products]
      .filter((product) => category === "all" || product.category === category)
      .filter((product) =>
        [product.name, product.description].join(" ").toLowerCase().includes(normalized)
      )
      .sort((a, b) => {
        if (sort === "cheap") return a.price - b.price;
        if (sort === "expensive") return b.price - a.price;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [category, query, sort]);

  return (
    <section className="section">
      <div className="container">
        <div className={styles.head}>
          <div>
            <h1 className="section-title">Каталог товаров</h1>
            <p className="muted">
              Поиск, фильтрация по категориям и сортировка по цене.
            </p>
          </div>
        </div>

        <div className={styles.toolbar}>
          <label className={styles.search}>
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Найти технику"
            />
          </label>
          <select
            className="select"
            value={category}
            onChange={(event) => setCategory(event.target.value as Category | "all")}
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <select
            className="select"
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
          >
            <option value="new">Сначала новые</option>
            <option value="cheap">Цена по возрастанию</option>
            <option value="expensive">Цена по убыванию</option>
          </select>
        </div>

        {filtered.length ? (
          <div className="grid product-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty">Товары не найдены.</div>
        )}
      </div>
    </section>
  );
}
