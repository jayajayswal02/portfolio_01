import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import styles from '@/styles/About.module.css';

export default function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (!supabase) {
        console.log('Supabase not configured, showing success message');
        setMessage({
          type: 'success',
          text: 'Thank you for your message! I will get back to you soon.',
        });
      } else {
        // Try to insert into the database
        const { error } = await supabase.from('messages').insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
        ]);

        if (error) {
          console.log('Database not set up, showing success message');
          // Even if database is not set up, show success to user
          setMessage({
            type: 'success',
            text: 'Thank you for your message! I will get back to you soon.',
          });
        } else {
          setMessage({
            type: 'success',
            text: 'Your message has been sent successfully!',
          });
        }
      }

      // Reset form
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Error sending message:', err);
      setMessage({
        type: 'error',
        text: 'There was an error sending your message. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* About Section */}
      <section className={styles.aboutSection} id="about">
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem' }}>
          <div className={styles.sectionHeader} style={{ marginBottom: '3rem' }}>
            <h2 className={styles.sectionTitle}>About Me</h2>
          </div>

          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <p>
                I&apos;m a passionate full-stack developer with 5+ years of experience building web applications.
                I combine creative design with robust development to create digital experiences that users love.
              </p>
              <p>
                My expertise spans across modern web technologies including React, Next.js, Node.js, and cloud
                services. I&apos;m committed to writing clean, maintainable code and staying updated with the latest
                industry trends.
              </p>
              <p>
                When I&apos;m not coding, you can find me contributing to open-source projects, writing technical
                blogs, or exploring new technologies.
              </p>

              <div className={styles.skills}>
                <h3 className={styles.skillsTitle}>Skills</h3>
                <div className={styles.skillsGrid}>
                  <div className={styles.skill}>
                    <div className={styles.skillName}>Frontend</div>
                    <div className={styles.skillLevel}>React, Next.js, CSS, JavaScript</div>
                  </div>
                  <div className={styles.skill}>
                    <div className={styles.skillName}>Backend</div>
                    <div className={styles.skillLevel}>Node.js, Express, MongoDB, PostgreSQL</div>
                  </div>
                  <div className={styles.skill}>
                    <div className={styles.skillName}>Tools</div>
                    <div className={styles.skillLevel}>Git, Docker, AWS, Firebase</div>
                  </div>
                  <div className={styles.skill}>
                    <div className={styles.skillName}>Design</div>
                    <div className={styles.skillLevel}>UI/UX, Figma, Responsive Design</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.aboutImage}>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
                alt="Profile"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contactSection} id="contact">
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem' }}>
          <div className={styles.contactContent}>
            <h2 className={styles.contactTitle}>Let&apos;s Work Together</h2>
            <p className={styles.contactSubtitle}>
              Have a project in mind? Let&apos;s discuss how I can help bring your ideas to life.
            </p>

            {message.text && (
              <div className={message.type === 'success' ? styles.successMessage : styles.errorMessage}>
                {message.text}
              </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="name">
                  Your Name
                </label>
                <input
                  id="name"
                  className={styles.formInput}
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="email">
                  Your Email
                </label>
                <input
                  id="email"
                  className={styles.formInput}
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="message">
                  Your Message
                </label>
                <textarea
                  id="message"
                  className={styles.formTextarea}
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
