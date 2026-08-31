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
function App() {
  return (<>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Internship/>} />
      <Route path="/careers" element={<CareerHome/>} />
      <Route path="/careers/internship" element={<Internship/>} />
      <Route path="/careers/hr-policy" element={<HRPolicy/>} />
      <Route path="/careers/join-fulltime" element={<JoinFullTime/>} />
      <Route path="/careers/influencer-signup" element={<InfluencerSignup/>} />
      <Route path="/careers/freelance" element={<Freelance/>} />
    </Routes>
    <Footer/>
  </>

  );
}

export default App
