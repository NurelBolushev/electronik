"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { useToast } from "@/components/ToastProvider";
import styles from "./contacts.module.scss";

export default function ContactsPage() {
  const { showToast } = useToast();
  const [sending, setSending] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      event.currentTarget.reset();
      setSending(false);
      showToast("Сообщение отправлено", "success");
    }, 500);
  };

  return (
    <section className="section">
      <div className={`container ${styles.layout}`}>
        <div>
          <h1 className="section-title">Контакты</h1>
          <div className={styles.info}>
            <p>
              <MapPin size={20} /> Бишкек, ул. Технопарк 12
            </p>
            <p>
              <Phone size={20} /> +996 700 000 000
            </p>
            <p>
              <Mail size={20} /> hello@electronika.kg
            </p>
          </div>
          <div className={styles.map}>
            <iframe
              title="Карта Electronika"
              src="https://www.openstreetmap.org/export/embed.html?bbox=74.569%2C42.846%2C74.633%2C42.895&layer=mapnik"
            />
          </div>
        </div>
        <form className={styles.form} onSubmit={submit}>
          <h2>Форма обратной связи</h2>
          <input className="input" name="name" placeholder="Имя" required />
          <input className="input" name="email" type="email" placeholder="Email" required />
          <textarea className="textarea" name="message" placeholder="Сообщение" required />
          <button className="button" disabled={sending}>
            {sending ? "Отправка..." : "Отправить"}
          </button>
        </form>
      </div>
    </section>
  );
}
