import type { MlPredictionClient } from '../../../../infrastructure/http/ml/MlPredictionClient.js';
import { ML_SERVICE_MESSAGES } from '../../../../shared/predictive/PredictiveStatusMessages.js';
import type { CheckMlServiceResult } from './result/CheckMlServiceResult.js';

/**
 * Disponibilidad acotada del servicio Python (/health/ready). Mensajes estáticos: no expone
 * claves, rutas de modelos ni detalles internos del error.
 */
export class CheckMlService {
  constructor(
    private readonly ml: Pick<MlPredictionClient, 'ready'>,
    private readonly configured: boolean,
  ) {}

  async execute(input: { requestId: string }): Promise<CheckMlServiceResult> {
    if (!this.configured) {
      return {
        service: 'ml',
        status: 'disabled',
        message: ML_SERVICE_MESSAGES.NOT_CONFIGURED,
        servingStatus: null,
        operationalUseAllowed: false,
      };
    }

    try {
      const ready = await this.ml.ready({ requestId: input.requestId });
      return {
        service: 'ml',
        status: 'ok',
        message: ML_SERVICE_MESSAGES.AVAILABLE,
        servingStatus: ready.serving_status,
        operationalUseAllowed: false,
      };
    } catch {
      return {
        service: 'ml',
        status: 'error',
        message: ML_SERVICE_MESSAGES.UNAVAILABLE,
        servingStatus: null,
        operationalUseAllowed: false,
      };
    }
  }
}
