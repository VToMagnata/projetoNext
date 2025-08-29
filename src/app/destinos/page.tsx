import Card from "../components/Card";
import styles from "./destinos.module.css";
import { CardProps } from "@/types/types";

const Destinos = () => {
  return (
    <main>
      <h1 className={styles.title}>Destinos</h1>
      <section className={styles.grid}>
        <Card title="Praia" img="./praia.png" />
        <Card title="Paris" img="/paris.png" />
        <Card title="Montanha" img="/montanha.png" />
        <Card title="Deserto" img="/deserto.png" />
      </section>
    </main>
  );
};

export default Destinos;
