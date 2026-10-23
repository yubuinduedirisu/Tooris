export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'LEARN-TO-LEARN-SECRET-2026',
  expiresIn: '7d'
};
