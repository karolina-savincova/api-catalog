import { useParams } from 'react-router';
import type { ReactElement } from 'react';

import {
  ApiDescription,
  ApiServers,
  ApiEndpoint,
  ApiTags,
} from '../../components';
import { NotFound } from '../not-found';
import { APIS_MAP } from '../../utils';

import './api-view.css';

export function APIView(): ReactElement {
  const { apiId } = useParams();

  const apiData = apiId ? APIS_MAP[apiId] : undefined;

  if (!apiData) {
    return <NotFound />;
  }

  return (
    <div className="section">
      {apiData && <ApiDescription description={apiData} />}
      {apiData?.servers && (
        <div className="dropdownSection">
          <ApiServers servers={apiData?.servers} />
        </div>
      )}
      {apiData?.tags && (
        <div className="dropdownSection">
          <ApiTags tags={apiData?.tags} />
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
