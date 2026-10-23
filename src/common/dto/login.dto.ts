export class LoginDto {
  email: string;
  password: string;
  constructor(data: any) {
    if (!data.email || !data.password) throw new Error('Email & password required');
    this.email = data.email;
    this.password = data.password;
  }
}
