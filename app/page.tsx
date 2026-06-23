import Link from "next/link";
import { CreditCard, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import styles from "./page.module.scss";

const benefits = [
  {
    icon: Truck,
    title: "Быстрая доставка",
    text: "По Бишкеку и регионам Кыргызстана."
  },
  {
    icon: ShieldCheck,
    title: "Гарантия",
    text: "Качественная техника и прозрачный сервис."
  },
  {
    icon: CreditCard,
    title: "Удобная оплата",
    text: "Наличными, картой или после оформления заказа."
  },
  {
    icon: Sparkles,
    title: "Новые модели",
    text: "Свежая техника для дома, учебы и бизнеса."
  }
];

export default function HomePage() {
  const popularProducts = products.slice(0, 4);

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <span>Интернет-магазин электроники</span>
            <h1>Electronika</h1>
            <p>
              Смартфоны, ноутбуки, аудио и аксессуары в адаптивном магазине.
              Товары теперь добавляются прямо в коде проекта.
            </p>
            <div className={styles.heroActions}>
              <Link className="button" href="/catalog">
                Открыть каталог
              </Link>
              <Link className="button secondary" href="/contacts">
                Контакты
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Популярные товары</h2>
          <div className="grid product-grid">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.band}`}>
        <div className="container">
          <h2 className="section-title">Категории</h2>
          <div className={styles.categories}>
            {["Смартфоны", "Ноутбуки", "Аудио", "Гаджеты", "Аксессуары"].map(
              (category) => (
                <Link key={category} href="/catalog">
                  {category}
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Преимущества магазина</h2>
          <div className={styles.benefits}>
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div className="panel" key={benefit.title}>
                  <Icon size={28} />
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
