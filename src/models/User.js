const database = {
  users: [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
  ],
  nextId: 3
};

export default class User {
  static findAll() {
    return database.users;
  }

  static findById(id) {
    return database.users.find((user) => user.id === id) || null;
  }

  static create({ name, email }) {
    const user = { id: database.nextId++, name, email };
    database.users.push(user);
    return user;
  }

  static update(id, data) {
    const user = User.findById(id);
    if (!user) {
      return null;
    }
    user.name = data.name ?? user.name;
    user.email = data.email ?? user.email;
    return user;
  }

  static delete(id) {
    const index = database.users.findIndex((user) => user.id === id);
    if (index === -1) {
      return false;
    }
    database.users.splice(index, 1);
    return true;
  }
}
