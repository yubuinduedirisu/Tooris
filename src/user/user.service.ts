import { User } from './user.entity';
export class UserService {
  private users: User[] = [];
  create(email: string, password: string) {
    const user = new User(email, password);
    this.users.push(user);
    return user;
  }
  findByEmail(email: string) {
    return this.users.find(u => u.email === email);
  }
  findAll() {
    return this.users;
  }
}
