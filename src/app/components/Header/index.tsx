import Link from "next/link";
import styles from "./header.module.css";

const Header = () => {
  return (
    <header className={styles.nav}>
      <Link className={styles.title} href="/">
        <h1 className={styles.title}>Portal de Viagens</h1>
      </Link>
      <span className={styles.gap}>
        <Link className={styles.x} href="/">
          Home
        </Link>
        <Link className={styles.x} href="/destinos">
          Destinos
        </Link>
      </span>
    </header>
  );
};

export default Header;
