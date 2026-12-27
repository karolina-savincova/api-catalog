import type { ReactElement } from 'react';
import type { OpenAPISchema } from '../../../../models';

import './api-description.css';

export function ApiDescription({
  description,
}: {
  description: OpenAPISchema;
}): ReactElement {
  const { openapi, info, $self, jsonSchemaDialect, externalDocs } = description;

  return (
    <div className="header">
      <h1>{info.title}</h1>
      {info.summary && <h3>{info.summary}</h3>}
      <div className="versions">
        <span className="version">openapi {openapi}</span>
        <span className="version">version {info.version}</span>
      </div>
      <div className="details">
        {$self && <a href={$self}>{$self}</a>}
        {info.description && <p>{info.description}</p>}
        {info.termsOfService && (
          <p>
            <b>termsOfService:</b>{' '}
            <a href={info.termsOfService}>{info.termsOfService}</a>
          </p>
        )}
        {info.contact && (
          <div>
            <h3>Contact</h3>
            {info.contact.name && (
              <p>
                <b>name: </b>
                {info.contact.name}
              </p>
            )}
            {info.contact.email && (
              <p>
                <b>email: </b>
                {info.contact.email}
              </p>
            )}
            {info.contact.url && (
              <p>
                <b>url: </b>
                <a href={info.contact.url}>{info.contact.url}</a>
              </p>
            )}
          </div>
        )}
        {info.license && (
          <div>
            <h3>License</h3>
            {info.license.name && (
              <p>
                <b>name: </b>
                {info.license.name}
              </p>
            )}
            {info.license.identifier && (
              <p>
                <b>identifier: </b>
                {info.license.identifier}
              </p>
            )}
            {info.license.url && (
              <p>
                <b>url: </b>
                <a href={info.license.url}>{info.license.url}</a>
              </p>
            )}
          </div>
        )}
        {jsonSchemaDialect && (
          <p>
            <b>jsonSchemaDialect: </b>
            <a href={jsonSchemaDialect}>{jsonSchemaDialect}</a>
          </p>
        )}

        {externalDocs && (
          <div>
            <h3>External docs</h3>
            {externalDocs.description && <p>{externalDocs.description}</p>}
            <p>
              <b>url: </b>
              <a href={externalDocs.url}>{externalDocs.url}</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
