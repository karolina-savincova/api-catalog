import type { PathDetailSchema } from '../../../../models';

import './api-endpoint.css';

export function ApiEndpoint({
  endpoint,
  pathDetail,
}: {
  endpoint: string;
  pathDetail: PathDetailSchema;
}) {
  return (
    <>
      {(pathDetail.summary || pathDetail.description) && (
        <div className="endpointDescription">
          {pathDetail.summary && <h2>{pathDetail.summary}</h2>}
          {pathDetail.description && <p>{pathDetail.description}</p>}
          <p>{endpoint}</p>
        </div>
      )}
    </>
  );
}
