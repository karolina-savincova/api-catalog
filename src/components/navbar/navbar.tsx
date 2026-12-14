import type { ReactElement } from 'react';
import { Link } from 'react-router';

import './navbar.css';

export function Navbar(): ReactElement {
  return (
    <header className="navbar">
      <Link className="title" to={'/api-catalog/'}>
        <b>API Catalog</b>
      </Link>
      <div className="buttonsRow">
        <Link className="button" to={'/api-catalog/'}>
          Catalog
        </Link>
      </div>
    </header>
  );
}
