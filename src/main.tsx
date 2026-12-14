import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';

import { Catalog, Navbar } from './components';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="api-catalog">
          <Route index element={<Catalog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
