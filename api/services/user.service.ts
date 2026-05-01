import { APIClient } from '../client/apiClient';


export class UserService {

    private apiClient: APIClient;


    constructor(apiClient: APIClient) {
        this.apiClient = apiClient;
    }


    async getUsers() {
        // GET /users - JSONPlaceholder returns array of users

        return await this.apiClient.get('users');
    }


    async createUser(userData: any) {
        // POST /users - JSONPlaceholder accepts user creation

        return await this.apiClient.post('users', userData);
    }


    async updateUser(id: string, data: any) {
        return await this.apiClient.put(`users/${id}`, data);
    }


    async deleteUser(id: string) {
        return await this.apiClient.delete(`users/${id}`);
    }
}
