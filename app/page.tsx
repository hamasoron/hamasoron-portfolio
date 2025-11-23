import Navigation from './components/Navigation';
import Hero from './components/Hero';
import SkillsOverview from './components/SkillsOverview';
import CertificationsOverview from './components/CertificationsOverview';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <Navigation />
      <main className="pt-16">
        <Hero />
        <SkillsOverview />
        <CertificationsOverview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
