import type { PathDetailSchema } from '../../../../models';
import { ApiMethod } from './components';
import { ApiServers } from '../api-servers';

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
          {pathDetail.servers && (
            <>
              <hr className="solid" />
              <div className="methodServers">
                <ApiServers servers={pathDetail.servers} />
              </div>
            </>
          )}
        </div>
      )}

      {pathDetail.get && (
        <ApiMethod
          methodType="get"
          methodDetails={pathDetail.get}
          endpoint={endpoint}
        />
      )}
      {pathDetail.put && (
        <ApiMethod
          methodType="put"
          methodDetails={pathDetail.put}
          endpoint={endpoint}
        />
      )}
      {pathDetail.post && (
        <ApiMethod
          methodType="post"
          methodDetails={pathDetail.post}
          endpoint={endpoint}
        />
      )}
      {pathDetail.delete && (
        <ApiMethod
          methodType="delete"
          methodDetails={pathDetail.delete}
          endpoint={endpoint}
        />
      )}
      {pathDetail.options && (
        <ApiMethod
          methodType="options"
          methodDetails={pathDetail.options}
          endpoint={endpoint}
        />
      )}
      {pathDetail.head && (
        <ApiMethod
          methodType="head"
          methodDetails={pathDetail.head}
          endpoint={endpoint}
        />
      )}
      {pathDetail.patch && (
        <ApiMethod
          methodType="patch"
          methodDetails={pathDetail.patch}
          endpoint={endpoint}
        />
      )}
      {pathDetail.trace && (
        <ApiMethod
          methodType="trace"
          methodDetails={pathDetail.trace}
          endpoint={endpoint}
        />
      )}
      {pathDetail.query && (
        <ApiMethod
          methodType="query"
          methodDetails={pathDetail.query}
          endpoint={endpoint}
        />
      )}
    </>
  );
}
