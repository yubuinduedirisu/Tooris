# TOORIS SECURITY - STAGE 1
## SACGUADRISS
- Initial Access Page: /gateway - gateway cookie httpOnly, secure, sameSite=strict, 8h expiry
- Three-Face: ADMIN (Super/Admin/Institution), BUSINESS (Teacher/Staff), ORDINARY (Student/Parent)
- New-user: /api/sacguadriss/verify checks institution + registrationNumber + accessCode (USED/expired blocked)
- Existing-user re-verify: /api/sacguadriss/reverify requires gateway + password second auth
- Second auth before protected materials: /api/sacguadriss/reverify
- Gateway cannot be reused: JWT with gateway:true, verified server-side, cleared on logout
## PRIVACY / SAFEGUARDING
- Privacy: no passwords/tokens in logs, httpOnly cookies

