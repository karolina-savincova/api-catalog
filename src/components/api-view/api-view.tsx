import { useParams } from 'react-router';
import type { ReactElement } from 'react';
import { ApiDescription, ApiServers, ApiEndpoint } from './components';
import { APIS_MAP } from '../../utils';

import './api-view.css';

export function APIView(): ReactElement {
  const { apiId } = useParams();

  const apiData = apiId ? APIS_MAP[apiId] : undefined;

  return (
    <div className="section">
      {apiData && <ApiDescription description={apiData} />}
      {apiData?.servers && (
        <div className="servers">
          <ApiServers servers={apiData?.servers} />
        </div>
      )}
      {apiData?.paths && (
        <div className="endpointsSection">
          {Object.entries(apiData.paths).map(
            ([endpoint, pathDetail], index) =>
              pathDetail && (
                <ApiEndpoint
                  key={index}
                  endpoint={endpoint}
                  pathDetail={pathDetail}
                />
              )
          )}
        </div>
      )}
    </div>
  );
}
