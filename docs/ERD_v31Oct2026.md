# ERD v31Oct2026 - CONTROLLED MIGRATION - STAGE 3

## Law Compliance
- Law 6: FounderCredential independent (not reuse User password)
- Law 9: institutionId in User, Course, Session, AuditLog (isolation)
- Law 10: Session jti + refreshTokenHash (15m + 7d)
- Correction 4: Unified profile YES, reuse privileged secrets NO
- Correction 5: Business Centre & Social DEFERRED

## Migration Order
M1: Institution
M2: User.institutionId
M3: Session
M4: FounderCredential
M5: AuditLog
M6: Course.institutionId

## Verification
Stage 3 tests will prove 6 Courses Proof: Institution A cannot see Institution B courses (403)
