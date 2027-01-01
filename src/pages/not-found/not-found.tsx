import type { ReactElement } from 'react';
import { Link } from 'react-router';

export function NotFound(): ReactElement {
  return (
    <div className="section">
      <div className="header">
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for doesn't exist.</p>
        <Link className="button" to={'/'}>
          Return to the homepage
        </Link>
      </div>
    </div>
  );
}
