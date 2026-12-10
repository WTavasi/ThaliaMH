import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Impact from './pages/Impact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="impact" element={<Impact />} />
          {/* Redirects for the old URLs */}
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="aboutus" element={<Navigate to="/about" replace />} />
          <Route path="ourimpact" element={<Navigate to="/impact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
