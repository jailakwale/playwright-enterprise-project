// This defines the structure (shape) of our configuration object
// TypeScript ensures we NEVER miss required fields

export type EnvConfig = {
    baseURL: string;     // URL of UI application
    apiURL: string;      // URL of backend API
    username: string;    // login username
    password: string;    // login password
  };