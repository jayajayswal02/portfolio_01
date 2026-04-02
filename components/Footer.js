import Link from 'next/link';
import styles from '@/styles/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>About Me</h3>
            <p>
              A passionate full-stack developer creating beautiful web experiences with modern technologies.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                🐙
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                💼
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                𝕏
              </a>
              <a href="mailto:your.email@example.com" className={styles.socialLink}>
                ✉️
              </a>
            </div>
          </div>

          <div className={styles.footerSection}>
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link href="#home">Home</Link>
              </li>
              <li>
                <Link href="#about">About</Link>
              </li>
              <li>
                <Link href="#projects">Projects</Link>
              </li>
              <li>
                <Link href="#contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3>Services</h3>
            <ul>
              <li>
                <a href="#projects">Web Development</a>
              </li>
              <li>
                <a href="#projects">UI/UX Design</a>
              </li>
              <li>
                <a href="#projects">App Development</a>
              </li>
              <li>
                <a href="#projects">Consulting</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3>Contact Info</h3>
            <ul>
              <li>Email: your.email@example.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Location: Your City, Country</li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Your Name. All rights reserved.</p>
          <p>Designed and developed with ❤️ using Next.js</p>
        </div>
      </div>
    </footer>
  );
}
