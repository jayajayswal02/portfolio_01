import { useState } from 'react';
import Link from 'next/link';
import styles from '@/styles/Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.navbarContent}>
        <Link href="/">
          <div className={styles.logo}>
            <span>💼</span> Portfolio
          </div>
        </Link>

        <nav>
          <ul className={`${styles.navLinks} ${isMenuOpen ? styles.active : ''}`}>
            <li>
              <Link href="#home" className={styles.navLink}>
                Home
              </Link>
            </li>
            <li>
              <Link href="#projects" className={styles.navLink}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="#skills" className={styles.navLink}>
                Skills
              </Link>
            </li>
            <li>
              <Link href="#about" className={styles.navLink}>
                About
              </Link>
            </li>
            <li>
              <Link href="#contact" className={styles.navLink}>
                Contact
              </Link>
            </li>
            <li>
              <a href="#contact" className={styles.cta}>
                Get in Touch
              </a>
            </li>
          </ul>
        </nav>

        <div className={styles.hamburger} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
