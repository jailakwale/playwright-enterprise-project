import { request, APIRequestContext } from '@playwright/test';
// request → Playwright API client (like Axios but built-in)


export class APIClient {

  private requestContext: APIRequestContext;
  // Holds API session (cookies, headers, etc.)


  constructor(requestContext: APIRequestContext) {
    this.requestContext = requestContext;
  }


  async get(endpoint: string, token?: string) {
    return await this.requestContext.get(endpoint, {
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : {},
    });
  }


  async post(endpoint: string, data: any) {
    // Generic POST method

    return await this.requestContext.post(endpoint, {
      data, // request body
    });
  }


  async put(endpoint: string, data: any) {
    return await this.requestContext.put(endpoint, {
      data,
    });
  }


  async delete(endpoint: string) {
    return await this.requestContext.delete(endpoint);
  }
}