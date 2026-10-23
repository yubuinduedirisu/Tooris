import { AuthIdentityModule } from './modules/auth/auth.module';
import { AcademicEngineModule } from './modules/academic/academic.module';
import { FinanceOpsModule } from './modules/finance/finance.module';
import { LearningHubModule } from './modules/learning/learning-hub.module';
import { CommunicationHubModule } from './modules/communication/comm-hub.module';
import { PeopleWellbeingModule } from './modules/wellbeing/people.module';
import { SecurityComplianceModule } from './modules/security/security.module';
import { SmartAnalyticsModule } from './modules/analytics/analytics.module';
import { IntegrationsModule } from './modules/integrations/integrations.module';
import { SystemCoreModule } from './modules/core/system-core.module';
export class AppModule {
  modules = [new AuthIdentityModule(), new AcademicEngineModule(), new FinanceOpsModule(), new LearningHubModule(), new CommunicationHubModule(), new PeopleWellbeingModule(), new SecurityComplianceModule(), new SmartAnalyticsModule(), new IntegrationsModule(), new SystemCoreModule()];
  constructor(){ console.log("🚀 10 STAGES LOADED"); this.modules.forEach(m=>console.log(`✅ ${m.name}`)); }
}
