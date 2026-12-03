// TOORIS MASTER PLAN - SESSION TIMES - DO NOT CHANGE WITHOUT OWNER APPROVAL
export const SESSION = {
  ORDINARY_INACTIVITY: 60 * 60, // 1 hour - ordinary users
  ADMIN_INACTIVITY: 30 * 60, // 30 mins - administrators
  ADMIN_GATE_REAUTH: 72 * 60 * 60, // 72 hours - admin gate reauthentication
  LANDING: 2 * 60 * 60, // 2 hours - landing environment
  ORDINARY_LANDING: 5 * 60 * 60, // 5 hours - ordinary user landing access
  GATEWAY_CODE: 15 * 60, // 15 mins - gateway code short-lived, single-use
};
export function sessionMaxAgeFor(role: string) {
  if (role.includes("admin") || role.includes("authority") || role.includes("super")) return SESSION.ADMIN_INACTIVITY;
  return SESSION.ORDINARY_INACTIVITY;
}
