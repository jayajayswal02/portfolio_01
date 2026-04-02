import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import styles from '@/styles/Projects.module.css';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      if (!supabase) {
        console.log('Supabase not configured, using demo data');
        setProjects(getDemoProjects());
        setLoading(false);
        return;
      }

      // Try to insert into the database
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.log('Error fetching projects, using demo data:', error);
        setProjects(getDemoProjects());
      } else {
        setProjects(data || getDemoProjects());
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      setProjects(getDemoProjects());
    } finally {
      setLoading(false);
    }
  };

  const getDemoProjects = () => [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with payment integration and inventory management.',
      tags: ['Next.js', 'React', 'Stripe', 'MongoDB'],
      github: '#',
      demo: '#',
      image: '🛍️',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates and team features.',
      tags: ['React', 'Firebase', 'Tailwind CSS'],
      github: '#',
      demo: '#',
      image: '✓',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Beautiful weather dashboard with real-time data, forecasts, and interactive maps.',
      tags: ['Next.js', 'API Integration', 'Chart.js'],
      github: '#',
      demo: '#',
      image: '🌤️',
    },
    {
      id: 4,
      title: 'Social Media Analytics',
      description: 'Analytics dashboard for tracking social media metrics and performance insights.',
      tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
      github: '#',
      demo: '#',
      image: '📊',
    },
    {
      id: 5,
      title: 'Blog CMS',
      description: 'Content management system for blogging with markdown support and SEO optimization.',
      tags: ['Next.js', 'GraphQL', 'Contentful'],
      github: '#',
      demo: '#',
      image: '📝',
    },
    {
      id: 6,
      title: 'Video Streaming App',
      description: 'Video streaming platform with user authentication, playlist management, and recommendations.',
      tags: ['React', 'Node.js', 'FFmpeg', 'AWS'],
      github: '#',
      demo: '#',
      image: '🎬',
    },
  ];

  return (
    <section className={styles.projectsSection} id="projects">
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 1.5rem' }}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionSubtitle}>
            Explore some of my recent work and the technologies I&apos;ve worked with.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading projects...</div>
        ) : (
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <div key={project.id} className={styles.projectCard}>
                <div className={styles.projectImage}>{project.image}</div>
                <div className={styles.projectInfo}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDescription}>{project.description}</p>
                  <div className={styles.projectTags}>
                    {project.tags.map((tag, index) => (
                      <span key={index} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className={styles.projectLinks}>
                    <a href={project.github} className={styles.projectLink}>
                      GitHub →
                    </a>
                    <a href={project.demo} className={styles.projectLink}>
                      Demo →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
