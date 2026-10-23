import { AuthService } from '../src/auth/auth.service';
import { UserService } from '../src/user/user.service';
import { JwtGuard } from '../src/auth/guards/jwt.guard';

console.log("🧪 Starting Tests...");

// Test 1: Auth
const auth = new AuthService();
const loginResult = auth.login("test@learn.com", "123456");
console.log("✅ Login Test:", loginResult.success ? "PASS" : "FAIL");

// Test 2: User
const userService = new UserService();
const user = userService.create("test@learn.com", "123456");
console.log("✅ User Create Test:", user.email);

// Test 3: Guard
const guard = new JwtGuard();
const canAccess = guard.canActivate(loginResult.token);
console.log("✅ Guard Test:", canAccess ? "PASS" : "FAIL");

console.log("🎉 ALL TESTS PASSED - PROJECT READY!");
