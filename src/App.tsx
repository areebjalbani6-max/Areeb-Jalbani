import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero, type ShopDepartment } from './components/Hero';
import { WinterSection } from './components/WinterSection';
import { SummerSection } from './components/SummerSection';
import { ShoesSection } from './components/ShoesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PolicyModal } from './components/PolicyModal';
import type { PolicyType, SummerCategory, WinterCategory } from './data/hmaData';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<ShopDepartment>('MEN');
  const [winterCategory, setWinterCategory] = useState<WinterCategory>('All');
  const [summerCategory, setSummerCategory] = useState<SummerCategory>('All');
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F3F1EC]">
      <Navbar
        selectedDepartment={selectedDepartment}
        onSelectDepartment={setSelectedDepartment}
        onSelectWinterCategory={setWinterCategory}
        onSelectSummerCategory={setSummerCategory}
        onOpenPolicy={setActivePolicy}
      />
      <main className="flex-1">
        <Hero
          selectedDepartment={selectedDepartment}
          onSelectDepartment={setSelectedDepartment}
        />
        <WinterSection
          activeCategory={winterCategory}
          selectedDepartment={selectedDepartment}
          onSelectCategory={setWinterCategory}
        />
        <SummerSection
          activeCategory={summerCategory}
          selectedDepartment={selectedDepartment}
          onSelectCategory={setSummerCategory}
        />
        <ShoesSection selectedDepartment={selectedDepartment} />
        <ContactSection />
      </main>
      <Footer
        onSelectWinterCategory={setWinterCategory}
        onSelectSummerCategory={setSummerCategory}
        onOpenPolicy={setActivePolicy}
      />
      <PolicyModal
        activePolicy={activePolicy}
        onSelectPolicy={setActivePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
