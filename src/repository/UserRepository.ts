import User from '../models/User.js';

export default class UserRepository {
  async findAll() {
    return User.findAll();
  }

  async findById(id: number) {
    return User.findById(id);
  }

  async create(data: { name: string; email: string }) {
    return User.create(data);
  }

  async update(id: number, data: Partial<{ name: string; email: string }>) {
    return User.update(id, data);
  }

  async delete(id: number) {
    return User.delete(id);
  }
}
