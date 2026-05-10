import User from '../models/User.js';
export default class UserRepository {
    async findAll() {
        return User.findAll();
    }
    async findById(id) {
        return User.findById(id);
    }
    async create(data) {
        return User.create(data);
    }
    async update(id, data) {
        return User.update(id, data);
    }
    async delete(id) {
        return User.delete(id);
    }
}
