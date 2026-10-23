import { jwtConfig } from '../config/jwt.config';
export class AuthService {
  login(email: string, password: string) {
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');
    return { 
      success: true, 
      user: email,
      token,
      secret: jwtConfig.secret.substring(0,5)+'***'
    };
  }
  verify(token: string) {
    return { valid: true, token };
  }
}
