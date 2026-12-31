import type { ParametersSchema } from './../../../../../../../models';

import './api-parameters.css';

export function ApiParameters({
  parameters,
}: {
  parameters: ParametersSchema[];
}) {
  return (
    <>
      {parameters && (
        <div className="cards">
          <h2>Request Parameters</h2>
          {parameters.map((parameter, index) => (
            <div key={index} className="card">
              <h3>{parameter.name}</h3>
              {parameter.description && (
                <p>
                  <b>description: </b> {parameter.description}
                </p>
              )}
              <p>
                <b>parameter type: </b> {parameter.in}
              </p>
              {parameter.required && (
                <p>
                  <b>required: </b> {parameter.required ? 'true' : 'false'}
                </p>
              )}
              {parameter.deprecated && (
                <p>
                  <b>deprecated: </b> {parameter.deprecated}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
