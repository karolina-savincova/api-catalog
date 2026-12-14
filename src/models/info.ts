export type InfoSchema = {
  title: string;
  summary?: string;
  description?: string;
  termsOfService?: string;
  contact?: ContactSchema;
  license?: LicenseSchema;
  version: string;
};

export type LicenseSchema = {
  name: string;
  identifier?: string;
  url?: string;
};

export type ContactSchema = {
  name?: string;
  email?: string;
  url?: string;
};
