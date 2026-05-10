import BaseController from './BaseController.js';
import UserService from '../services/UserService.js';

export default class UserController extends BaseController {
  constructor() {
    super();
    this.userService = new UserService();
  }

  async getAll(req, res) {
    try {
      const users = await this.userService.getAllUsers();
      return this.sendResponse(res, 200, users);
    } catch (error) {
      return this.handleError(res, error);
    }
  }

  async getById(req, res) {
    try {
      const user = await this.userService.getUserById(Number(req.params.id));
      if (!user) {
        return this.sendResponse(res, 404, { message: 'User not found' });
      }
      return this.sendResponse(res, 200, user);
    } catch (error) {
      return this.handleError(res, error);
    }
  }

  async create(req, res) {
    try {
      const user = await this.userService.createUser(req.body);
      return this.sendResponse(res, 201, user);
    } catch (error) {
      return this.handleError(res, error);
    }
  }

  async update(req, res) {
    try {
      const user = await this.userService.updateUser(Number(req.params.id), req.body);
      if (!user) {
        return this.sendResponse(res, 404, { message: 'User not found' });
      }
      return this.sendResponse(res, 200, user);
    } catch (error) {
      return this.handleError(res, error);
    }
  }

  async delete(req, res) {
    try {
      const deleted = await this.userService.deleteUser(Number(req.params.id));
      if (!deleted) {
        return this.sendResponse(res, 404, { message: 'User not found' });
      }
      return this.sendResponse(res, 204, {});
    } catch (error) {
      return this.handleError(res, error);
    }
  }
}
