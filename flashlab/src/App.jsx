import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer';
import Internship from './pages/careers/Internship';
import HRPolicy from './pages/careers/HRPolicy';
import JoinFullTime from './pages/careers/JoinFullTime';
import InfluencerSignup from './pages/careers/InfluencerSignup';
import Freelance from './pages/careers/Freelance';
import CareerHome from './pages/careers/CareerHome';
import Team from './pages/team/Team';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Portfolio from './pages/portfolio/Portfolio';
import Services from './pages/services/Services';
import DigitalAdvertising from './pages/services/DigitalAdvertising';
import SEOSemMarketing from './pages/services/SEOSemMarketing';
import SocialMediaManagement from './pages/services/SocialMediaManagement';
import ProductDesignStrategies from './pages/services/ProductDesignStrategies';
import WebAppDevelopment from './pages/services/WebAppDevelopment';
import OutdoorPrintAds from './pages/services/OutdoorPrintAds';
import Ecommerce from './pages/services/Ecommerce';
import Clients from './pages/clients/Clients';
import Connect from './pages/connect/Connect';
function App() {
  return (<>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/portfolio" element={<Portfolio/>} />
      <Route path="/services" element={<Services/>} />
      <Route path="/services/digital-advertising" element={<DigitalAdvertising/>} />
      <Route path="/services/seo-sem-marketing" element={<SEOSemMarketing/>} />
      <Route path="/services/social-media-management" element={<SocialMediaManagement/>} />
      <Route path="/services/product-design-strategies" element={<ProductDesignStrategies/>} />
      <Route path="/services/web-app-development" element={<WebAppDevelopment/>} />
      <Route path="/services/outdoor-print-ads" element={<OutdoorPrintAds/>} />
      <Route path="/services/ecommerce" element={<Ecommerce/>} />
      <Route path="/clients" element={<Clients/>} />
      <Route path="/careers" element={<CareerHome/>} />
      <Route path="/careers/internship" element={<Internship/>} />
      <Route path="/careers/hr-policy" element={<HRPolicy/>} />
      <Route path="/careers/join-fulltime" element={<JoinFullTime/>} />
      <Route path="/careers/influencer-signup" element={<InfluencerSignup/>} />
      <Route path="/careers/freelance" element={<Freelance/>} />
      <Route path="/team" element={<Team/>} />
      <Route path="/connect" element={<Connect/>} />
    </Routes>
    <Footer/>
  </>

  );
}

export default App
