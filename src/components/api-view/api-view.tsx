import { useParams } from 'react-router';
import type { ReactElement } from 'react';
import { ApiDescription, ApiServers } from './components';
import { APIS_MAP } from '../../utils';

export function APIView(): ReactElement {
  const { apiId } = useParams();

  const apiData = apiId ? APIS_MAP[apiId] : undefined;

  return (
    <div className="section">
      {apiData && <ApiDescription description={apiData} />}
      {apiData?.servers && <ApiServers servers={apiData?.servers} />}
    </div>
  );
}
