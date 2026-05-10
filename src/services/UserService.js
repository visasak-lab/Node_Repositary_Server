import UserRepository from '../repository/UserRepository.ts';

export default class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async getAllUsers() {
    return this.userRepository.findAll();
  }

  async getUserById(id) {
    return this.userRepository.findById(id);
  }

  async createUser(data) {
    if (!data.name || !data.email) {
      throw new Error('Name and email are required');
    }
    return this.userRepository.create(data);
  }

  async updateUser(id, data) {
    if (data.id && data.id !== id) {
      throw new Error('Cannot change user id');
    }
    return this.userRepository.update(id, data);
  }

  async deleteUser(id) {
    return this.userRepository.delete(id);
  }
}
