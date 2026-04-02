import { useEffect, useState } from 'react';
import styles from '@/styles/Skills.module.css';

export default function Skills() {
  const [animatedSkills, setAnimatedSkills] = useState({});

  useEffect(() => {
    // Trigger animation on mount
    setAnimatedSkills({
      languages: 95,
      frontend: 90,
      backend: 85,
      database: 88,
      tools: 92,
      devops: 80,
      concepts: 87,
    });
  }, []);

  const skillsData = [
    {
      id: 'languages',
      category: 'Programming Languages',
      icon: '💻',
      skills: ['English', 'Java', 'Python', 'JavaScript', 'C', 'C++'],
      color: 'skillTag',
      proficiency: 95,
    },
    {
      id: 'frontend',
      category: 'Frontend Development',
      icon: '🎨',
      skills: ['React', 'HTML', 'CSS', 'Next.js', 'Vite', 'JavaScript'],
      color: 'skillTagSecondary',
      proficiency: 90,
    },
    {
      id: 'backend',
      category: 'Backend Development',
      icon: '⚙️',
      skills: ['Java Fullstack', 'Advanced Java', 'Core Java', 'Thymeleaf', 'REST API'],
      color: 'skillTagTertiary',
      proficiency: 85,
    },
    {
      id: 'database',
      category: 'Database & ORM',
      icon: '🗄️',
      skills: ['Supabase', 'SQL', 'RDBMS', 'PostgreSQL'],
      color: 'skillTagQuaternary',
      proficiency: 88,
    },
    {
      id: 'tools',
      category: 'Tools & Version Control',
      icon: '🔧',
      skills: ['Git', 'GitHub'],
      color: 'skillTagQuinary',
      proficiency: 92,
    },
    {
      id: 'devops',
      category: 'Deployment & DevOps',
      icon: '🚀',
      skills: ['Deployment', 'Hosting', 'Domain Mapping'],
      color: 'skillTag',
      proficiency: 80,
    },
    {
      id: 'concepts',
      category: 'Core Concepts & Specializations',
      icon: '🧠',
      skills: ['OOPS', 'DSA', 'Prompt Engineering', 'SEO'],
      color: 'skillTagSecondary',
      proficiency: 87,
    },
  ];

  const allSkills = skillsData.flatMap((category) => category.skills);
  const totalSkills = allSkills.length;

  return (
    <section className={styles.skillsSection} id="skills">
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem' }}>
        <div className={styles.skillsHeader}>
          <h2 className={styles.skillsTitle}>My Skills & Expertise</h2>
          <p className={styles.skillsSubtitle}>
            A comprehensive range of technical skills and expertise developed through years of
            hands-on experience in web development, programming, and software engineering.
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className={styles.skillsContainer}>
          {skillsData.map((categoryData) => (
            <div key={categoryData.id} className={styles.skillCategory}>
              <div className={styles.categoryIcon}>{categoryData.icon}</div>
              <h3 className={styles.categoryTitle}>
                <span className={styles.categoryTitleText}>{categoryData.category}</span>
              </h3>
              <div className={styles.skillsList}>
                {categoryData.skills.map((skill, index) => (
                  <span key={index} className={`${styles.skillTag} ${styles[categoryData.color]}`}>
                    ✓ {skill}
                  </span>
                ))}
              </div>
              <div className={styles.skillCount}>{categoryData.proficiency}% Proficiency</div>
            </div>
          ))}
        </div>

        {/* All Skills Overview */}
        <div className={styles.allSkillsContainer}>
          <h3 className={styles.allSkillsTitle}>All Skills at a Glance</h3>
          <div className={styles.allSkillsGrid}>
            {allSkills.map((skill, index) => (
              <div key={index} className={styles.skillItem}>
                {skill}
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              padding: '1rem',
              backgroundColor: 'var(--bg-light)',
              borderRadius: '0.5rem',
            }}
          >
            <strong>Total Skills: {totalSkills}</strong>
          </div>
        </div>

        {/* Skill Proficiency Progress */}
        <div className={styles.allSkillsContainer}>
          <h3 className={styles.progressTitle}>Proficiency by Category</h3>
          <div className={styles.skillProgressContainer}>
            {skillsData.map((categoryData) => (
              <div key={categoryData.id} className={styles.skillProgressItem}>
                <div className={styles.skillProgressLabel}>
                  <span className={styles.skillProgressName}>{categoryData.category}</span>
                  <span className={styles.skillProgressPercent}>
                    {animatedSkills[categoryData.id] || 0}%
                  </span>
                </div>
                <div className={styles.skillProgressBar}>
                  <div
                    className={styles.skillProgressFill}
                    style={{
                      width: `${animatedSkills[categoryData.id] || 0}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div
          style={{
            marginTop: '3rem',
            padding: '2rem',
            backgroundColor: 'white',
            borderRadius: '1rem',
            boxShadow: 'var(--shadow-sm)',
            textAlign: 'center',
          }}
        >
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: 'var(--text-dark)' }}>
            Continuous Learning
          </h3>
          <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
            I&apos;m committed to continuous learning and staying updated with the latest
            technologies. Currently exploring advanced concepts in Cloud Architecture, AI/ML
            Integration, and DevOps practices.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '1rem',
            }}
          >
            <span
              style={{
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
              }}
            >
              🔥 Quick Learner
            </span>
            <span
              style={{
                backgroundColor: 'var(--secondary-color)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
              }}
            >
              🎯 Problem Solver
            </span>
            <span
              style={{
                backgroundColor: '#10b981',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
              }}
            >
              💡 Innovative Thinker
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
