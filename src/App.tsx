import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionGrid } from './components/CollectionGrid';
import { CraftStory } from './components/CraftStory';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F3F1EC]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CollectionGrid />
        <CraftStory />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
