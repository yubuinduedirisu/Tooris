import { AuthService } from './auth.service';
export class AuthController {
  service = new AuthService();
  login(req: any) {
    return this.service.login(req.email, req.password);
  }
}
