import styles from "./Skeleton.module.scss";

export function ProductSkeletons({ count = 8 }: { count?: number }) {
  return (
    <div className="grid product-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.card}>
          <div className={styles.image} />
          <div className={styles.line} />
          <div className={styles.short} />
          <div className={styles.button} />
        </div>
      ))}
    </div>
  );
}
