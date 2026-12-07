import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import { CITIES } from './data.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';

function NotFound() {
  return <main className="page-shell content-page"><p className="eyebrow">404</p><h1>That page drifted away.</h1><p className="lead">Use the navigation above to get back to the forecast.</p></main>;
}

export default function App() {
  const [cityId, setCityId] = useLocalStorage('skycast-city', CITIES[0].id);
  const [unit, setUnit] = useLocalStorage('skycast-temperature-unit', 'celsius');
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-frame">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home cityId={cityId} setCityId={setCityId} unit={unit} setUnit={setUnit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer className="site-footer"><span>© Skycast Weather</span><span>Made for curious skies <span aria-hidden="true">✳</span></span></footer>
      </div>
    </BrowserRouter>
  );
}
