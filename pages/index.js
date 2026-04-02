import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import About from '@/components/About';

export default function Home() {
  return (
    <Layout
      title="My Portfolio | Full-Stack Developer"
      description="Explore my portfolio showcasing web development projects, skills, and experience in creating beautiful and functional web applications."
    >
      <Hero />
      <Projects />
      <Skills />
      <About />
    </Layout>
  );
}
