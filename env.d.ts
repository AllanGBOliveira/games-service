declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    PORT: number;
    GATEWAY_SERVICE_HOST: string;
    GATEWAY_SERVICE_PORT: number;
    AUTH_SERVICE_PORT: number;
    AUTH_SERVICE_HOST: string;
  }
}
