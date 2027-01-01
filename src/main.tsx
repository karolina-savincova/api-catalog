import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';

import { Navbar, Footer } from './components';
import { Catalog, APIView, NotFound } from './pages';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/api-catalog">
      <Navbar />
      <Routes>
        <Route index element={<Catalog />} />
        <Route path="/:apiId" element={<APIView />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
