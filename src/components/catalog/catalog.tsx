import type { ReactElement } from 'react';
import { Link } from 'react-router';
import { APIS_MAP } from '../../utils';

import './catalog.css';

export function Catalog(): ReactElement {
  return (
    <div className="section">
      <div className="header">
        <h1>API Catalog</h1>
        <p>
          An API catalog built with React for displaying OpenAPI specifications.
        </p>
        <div className="buttonsColllection">
          {Object.entries(APIS_MAP).map(
            ([apiSpecFileName, apiSpecContent], index) => (
              <Link
                className="button"
                key={index}
                to={`/api-catalog/${apiSpecFileName}`}
              >
                {apiSpecContent.info.title}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}
