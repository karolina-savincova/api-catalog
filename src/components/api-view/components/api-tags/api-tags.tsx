import React, { type ReactElement } from 'react';
import type { TagSchema } from '../../../../models';

export function ApiTags({ tags }: { tags: TagSchema[] }): ReactElement {
  const [selected, setSelected] = React.useState('default');

  const changeSelectOptionHandler = (event: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setSelected(event.target.value);
  };

  const tagList = tags?.map((tag, index) => (
    <option key={index} value={tag.name}>
      {tag.name}
    </option>
  ));

  const tagsDescription = tags.find((tag) => tag.name === selected);

  return (
    <>
      {tags && (
        <>
          {tagList && (
            <select
              name="tags"
              value={selected}
              onChange={changeSelectOptionHandler}
            >
              <option value="default">Tags</option>
              {tagList}
            </select>
          )}

          {tagsDescription && (
            <>
              {tagsDescription.name && <h3>{tagsDescription.name}</h3>}
              {tagsDescription.summary && <b>{tagsDescription.summary}</b>}
              {tagsDescription.description && (
                <p>{tagsDescription.description}</p>
              )}
              {tagsDescription.parent && (
                <p>
                  <b>parent: </b>
                  {tagsDescription.parent}
                </p>
              )}
              {tagsDescription.kind && (
                <p>
                  <b>kind: </b>
                  {tagsDescription.kind}
                </p>
              )}
              {tagsDescription.externalDocs && (
                <div>
                  <h3>External docs</h3>
                  {tagsDescription.externalDocs.description && (
                    <p>{tagsDescription.externalDocs.description}</p>
                  )}
                  <p>
                    <b>url: </b>
                    <a href={tagsDescription.externalDocs.url}>
                      {tagsDescription.externalDocs.url}
                    </a>
                  </p>
                </div>
              )}
            </>
          )}
        </>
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
