export class User {
  id: string;
  email: string;
  password: string;
  createdAt: Date = new Date();
  constructor(email: string, password: string) {
    this.id = Math.random().toString(36).substring(7);
    this.email = email;
    this.password = password;
  }
}
