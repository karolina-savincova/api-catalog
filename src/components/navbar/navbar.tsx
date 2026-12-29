import type { ReactElement } from 'react';
import { Link } from 'react-router';

import './navbar.css';

export function Navbar(): ReactElement {
  return (
    <header className="navbar">
      <Link className="title" to={'/'}>
        <b>API Catalog</b>
      </Link>
      <div className="buttonsRow">
        <Link className="button" to={'/'}>
          Catalog
        </Link>
      </div>
    </header>
  );
}
