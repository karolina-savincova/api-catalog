import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';

import { Catalog, Navbar, APIView, Footer, NotFound } from './components';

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
