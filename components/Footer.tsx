import Link from "next/link";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h3>Electronika</h3>
          <p>Техника для работы, учебы и дома с быстрым оформлением заказа.</p>
        </div>
        <div>
          <strong>Разделы</strong>
          <Link href="/catalog">Каталог</Link>
          <Link href="/cart">Корзина</Link>
          <Link href="/favorites">Избранное</Link>
          <Link href="/contacts">Контакты</Link>
        </div>
        <div>
          <strong>Контакты</strong>
          <span>Бишкек, ул. Технопарк 12</span>
          <span>+996 773 243 444</span>
          <span>hello@electronika.kg</span>
        </div>
      </div>
    </footer>
  );
}
