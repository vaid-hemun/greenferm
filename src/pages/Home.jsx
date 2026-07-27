import MainLayout from "../layouts/MainLayout";
import SEO from "../seo/seo";
import Hero from "../components/hero/Hero";
import HeroStats from "../components/hero/HeroStats";
import About from "../components/about/About";
import Initiatives from "../components/initiatives/Initiatives";
import Impact1 from "../components/impact/Impact1";
import Gallery from "../components/gallery/Gallery";


const Home = () => {
  return (
    <>
      <SEO
        title="Greenfems Foundation | Empower • Sustain • Flourish"
        description="Greenfems Foundation is dedicated to empowering women, protecting the environment and creating sustainable communities."
        keywords="Greenfems Foundation, NGO, Women Empowerment, Sustainability"
      />

      <MainLayout>
        <Hero />
        <HeroStats />
        <About />
        <Initiatives />
        <Impact1 />
        <Gallery />
      </MainLayout>
    </>
  );
};

export default Home;
