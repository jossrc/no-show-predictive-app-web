import { ConflictException } from '../../../../shared/errors/business/ConflictException.js';
import { RISK_POLICY_UNAVAILABLE_MESSAGE } from '../../../../shared/predictive/PredictiveStatusMessages.js';

/** Filtro/orden por nivel sin política aprobada: se rechaza, nunca se devuelve «lista vacía». */
export class RiskPolicyUnavailableException extends ConflictException {
  static readonly CODE = 'RISK_POLICY_UNAVAILABLE';

  constructor() {
    super({
      message: RISK_POLICY_UNAVAILABLE_MESSAGE,
      code: RiskPolicyUnavailableException.CODE,
      details: { riskPolicyStatus: 'pending_validation' },
    });
  }
}
