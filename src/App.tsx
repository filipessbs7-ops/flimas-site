import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Technology from './components/Technology';
import Metrics from './components/Metrics';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  return (
    <div style={{ background: '#080C14', minHeight: '100vh' }}>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Metrics />
        <Technology />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
