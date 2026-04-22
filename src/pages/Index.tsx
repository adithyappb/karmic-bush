import StarField from "@/components/StarField";
import TopNav from "@/components/TopNav";
import HeroSection from "@/components/HeroSection";
import ManifestoSection from "@/components/ManifestoSection";
import LawsOfKarmicBush from "@/components/LawsOfKarmicBush";
import APASSection from "@/components/APASSection";
import FlowMap from "@/components/FlowMap";
import KnowledgeFlowMap from "@/components/KnowledgeFlowMap";
import CivilizationExplorer from "@/components/CivilizationExplorer";
import DualLensSection from "@/components/DualLensSection";
import PatternEngine from "@/components/PatternEngine";
import PhilosophyLayer from "@/components/PhilosophyLayer";
import ContributeSection from "@/components/ContributeSection";
import KBFooter from "@/components/KBFooter";

const Divider = () => (
  <div className="max-w-6xl mx-auto px-4">
    <div className="divider-gradient" />
  </div>
);

const Index = () => {
  return (
    <div className="relative min-h-screen bg-cosmic">
      <StarField />
      <TopNav />
      <div className="relative z-10">
        <HeroSection />
        <Divider />
        <ManifestoSection />
        <Divider />
        <LawsOfKarmicBush />
        <Divider />
        <APASSection />
        <Divider />
        <div id="flow"><FlowMap /></div>
        <KnowledgeFlowMap />
        <Divider />
        <CivilizationExplorer />
        <DualLensSection />
        <Divider />
        <PatternEngine />
        <PhilosophyLayer />
        <Divider />
        <ContributeSection />
        <KBFooter />
      </div>
    </div>
  );
};

export default Index;

