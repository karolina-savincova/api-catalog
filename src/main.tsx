import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';

import './index.css';
import { Catalog } from './components';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="api-catalog">
          <Route index element={<Catalog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
