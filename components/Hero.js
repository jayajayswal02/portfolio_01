import styles from '@/styles/Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem' }}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1>Welcome to My Portfolio</h1>
            <p>
              I&apos;m a passionate full-stack developer creating beautiful and functional web experiences.
              Let&apos;s build something amazing together!
            </p>
            <div className={styles.heroCTA}>
              <a href="#projects" className={styles.primaryBtn}>
                View My Work
              </a>
              <a href="#contact" className={styles.secondaryBtn}>
                Get in Touch
              </a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop" alt="Developer" />
          </div>
        </div>
      </div>
    </section>
  );
}
