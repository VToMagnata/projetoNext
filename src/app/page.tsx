import Link from "next/link";
import styles from "./page.module.css";

const Page = () => {
  return (
    <main className={styles.main}>
      <div>
        <h1 className={styles.title}>Bem-vindo</h1>
        <h1 className={styles.title1}>ao Portal de Viagens</h1>
        <h4 className={styles.mr}>
          Explore destinos incríveis e planeje suas próximas férias.
        </h4>
        <Link href="/destinos" className={styles.but}>
          Ver Destinos
        </Link>
      </div>
    </main>
  );
};

export default Page;
