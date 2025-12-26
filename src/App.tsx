import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Donation } from './pages/Donation';
import { Membership } from './pages/Membership';
import { Contact } from './pages/Contact';
import { Events } from './pages/Events';
import { Durgapuja } from './pages/Durgapuja';
import { SuryaNamaskar } from './pages/SuryaNamaskar';
import { Gallery } from './pages/Gallery';
import { Posts } from './pages/Posts';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="donation" element={<Donation />} />
          <Route path="membership" element={<Membership />} />
          <Route path="contact" element={<Contact />} />
          <Route path="events" element={<Events />} />
          <Route path="events/durgapuja" element={<Durgapuja />} />
          <Route path="events/surya-namaskar" element={<SuryaNamaskar />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="posts" element={<Posts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
