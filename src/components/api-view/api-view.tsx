import type { ReactElement } from 'react';
import { useParams } from 'react-router';

import { APIS_MAP } from '../../utils';

export function APIView(): ReactElement {
  const { apiId } = useParams();

  const apiData = apiId ? APIS_MAP[apiId] : undefined;

  return (
    <div className="section">
      {!apiData ? <h1>API not found</h1> : <h1>{apiId}</h1>}
    </div>
  );
}
