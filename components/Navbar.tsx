import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.navbarBrand}>
        DPS104G03L - Guía 2
      </Link>
      <div className={styles.navLinks}>
        <Link href="/ejemplo1" className={styles.navLink}>
          Ejemplo 1
        </Link>
        <Link href="/ejemplo2" className={styles.navLink}>
          Ejemplo 2
        </Link>
        <Link href="/ejemplo3" className={styles.navLink}>
          Ejemplo 3
        </Link>
        <Link href="/ejemplo4" className={styles.navLink}>
          Ejemplo 4
        </Link>
      </div>
    </nav>
  );
}
