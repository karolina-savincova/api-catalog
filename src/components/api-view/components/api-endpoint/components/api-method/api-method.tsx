import type { MethodDetailSchema } from '../../../../../../models';
import { ApiServers } from '../../../api-servers';
import { ApiParameters } from './api-parameters';

import './api-method.css';

export function ApiMethod({
  methodType,
  methodDetails,
  endpoint,
}: {
  methodType:
    | 'get'
    | 'put'
    | 'post'
    | 'delete'
    | 'options'
    | 'head'
    | 'patch'
    | 'trace'
    | 'query';
  methodDetails: MethodDetailSchema;
  endpoint: string;
}) {
  return (
    <>
      {methodDetails && (
        <>
          <details>
            {methodDetails.summary && (
              <summary>{methodDetails.summary}</summary>
            )}
            <div className="methodSection">
              <div className="methodDescription">
                <div className="methodHeader">
                  <p className="endpoint">
                    <b
                      className={methodType}
                    >{`${methodType.toLocaleUpperCase()}  `}</b>
                    {endpoint}
                  </p>
                  {methodDetails.tags && (
                    <div className="tags">
                      {methodDetails.tags.map((tag) => (
                        <span className="tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  {methodDetails.description && (
                    <p>{methodDetails.description}</p>
                  )}
                  {methodDetails.operationId && (
                    <p>
                      <b>operationId:</b> {methodDetails.operationId}
                    </p>
                  )}
                  {methodDetails.deprecated && <b>deprecated</b>}
                  {methodDetails.externalDocs && (
                    <>
                      <p>
                        <b>url: </b>
                        <a href={methodDetails.externalDocs.url}>
                          {methodDetails.externalDocs.url}
                        </a>
                        {methodDetails.externalDocs.description && (
                          <> ({methodDetails.externalDocs.description}) </>
                        )}
                      </p>
                    </>
                  )}
                </div>
              </div>
              {methodDetails.servers && (
                <>
                  <hr className="solid" />
                  <div className="methodServers">
                    <ApiServers servers={methodDetails.servers} />
                  </div>
                </>
              )}
              {methodDetails.parameters && (
                <>
                  <hr className="solid" />
                  <ApiParameters parameters={methodDetails.parameters} />
                </>
              )}
            </div>
          </details>
        </>
      )}
    </>
  );
}
