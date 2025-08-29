import { CardProps } from "@/types/types";
import styles from "./card.module.css";

const Card = ({ title, img }: CardProps) => {
  return (
    <main className={styles.card}>
      <img src={img} alt="img" className={styles.img} />
      <h1 className={styles.name}>{title}</h1>
    </main>
  );
};

export default Card;
