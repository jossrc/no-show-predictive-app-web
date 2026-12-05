import { ConflictException } from '../../../../shared/errors/business/ConflictException.js';

/** Sin habilitación previa para sobreasignación no se registra recuperación (cero INSERT). */
export class PreventiveActionRequiredException extends ConflictException {
  static readonly CODE = 'PREVENTIVE_ACTION_REQUIRED';

  constructor() {
    super({
      message: 'El horario no tiene una habilitación para sobreasignación registrada',
      code: PreventiveActionRequiredException.CODE,
    });
  }
}
