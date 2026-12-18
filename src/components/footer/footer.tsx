import type { ReactElement } from 'react';
import { Link } from 'react-router';

import './footer.css';

export function Footer(): ReactElement {
  return (
    <header className="footer">
      <div className="credit">
        <p>Created by Karolina Savincova</p>
      </div>
      <div className="buttonsRow">
        <Link className="button" to={'https://github.com/karolina-savincova'}>
          GitHub
        </Link>
        <Link
          className="button"
          to={'https://www.linkedin.com/in/karolina-savincova/'}
        >
          LinkedIn
        </Link>
      </div>
    </header>
  );
}
