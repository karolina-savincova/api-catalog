import type { ReactElement } from 'react';
import type { ServersSchema } from '../../../../models';

import './api-servers.css';
import React from 'react';

export function ApiServers({
  servers,
}: {
  servers: ServersSchema[];
}): ReactElement {
  const [selected, setSelected] = React.useState('default');

  const changeSelectOptionHandler = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSelected(event.target.value);
  };

  const serversList = servers?.map((server, index) => (
    <option key={index} value={server.url}>
      {server.url}
    </option>
  ));

  const serversDescription = servers.find((server) => server.url === selected);

  return (
    <>
      {servers && (
        <div className="servers">
          {serversList && (
            <select
              name="servers"
              value={selected}
              onChange={changeSelectOptionHandler}
            >
              <option value="default">Servers</option>
              {serversList}
            </select>
          )}

          {serversDescription && (
            <>
              {serversDescription.name && <h3>{serversDescription.name}</h3>}
              {serversDescription.description && (
                <p>{serversDescription.description}</p>
              )}
              {serversDescription.variables && (
                <div className="codeSection">
                  <h3>Variables</h3>
                  <pre>
                    <code>
                      {JSON.stringify(serversDescription.variables, null, 2)}
                    </code>
                  </pre>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

/*
url: string;
description?: string;
name?: string;
variables?: Record<string, VariablesSchema>;
};

export type VariablesSchema = {
enum?: [string];
default: string;
description?: string;
};
*/
