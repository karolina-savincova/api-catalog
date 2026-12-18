import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';

import { Catalog, Navbar, APIView, Footer } from './components';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="api-catalog">
          <Route index element={<Catalog />} />
          <Route path=":apiId" element={<APIView />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
