import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProjectsSection from '../components/ProjectsSection';
import ExperimentsSection from '../components/ExperimentsSection';
import ToolsSection from '../components/ToolsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <ProjectsSection />
            <ExperimentsSection />
            <ToolsSection />
            <ContactSection />
            <Footer />
        </div>
    );
};

export default Home;