import { config } from '../../config/config';
import { APIClient } from '../client/apiClient';

export class AuthService {
  private apiClient: APIClient;

  constructor(apiClient: APIClient) {
    this.apiClient = apiClient;
    console.log('AUTH SERVICE INITIALIZED WITH API CLIENT');
  }

  async login(username: string, password: string) {
    // Example endpoint (adjust for your API)
    const response = await this.apiClient.post('users', {
      username: config.username,
      password: config.password,
    });

    // Validate
    if (response.status() !== 200) {
      throw new Error('Auth failed');
    }

    const body = await response.json();

    // ReqRes returns { token: "..." }
    return body.token as string;
  }
}