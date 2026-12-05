/**
 * Textos públicos asociados al estado de validación y disponibilidad de los modelos predictivos.
 *
 * Es la única fuente de estos mensajes en la API. Los estados técnicos (`validationStatus`,
 * `calibrationStatus`, `riskPolicyStatus`, `classificationBasis`, `operationalUseAllowed`, versiones
 * y hashes de política) se exponen en sus propios campos y no dependen de esta redacción. Cuando
 * cambie el estado de la política de riesgo, la redacción se ajusta solo aquí.
 */

/** Etiqueta visible de cada banda relativa (el `label` técnico persistido no cambia). */
export const RELATIVE_BAND_LABELS = { LOW: 'Bajo', MEDIUM: 'Medio', HIGH: 'Alto' } as const;

/** Aviso que acompaña a toda banda relativa (detalle, listado, retención y política). */
export const RELATIVE_BAND_NOTICE =
  'Banda relativa (Bajo, Medio o Alto) que ubica cada estimación respecto de las demás del mismo modelo, según la política de bandas vigente. No equivale a una probabilidad de inasistencia ni a un nivel de riesgo operativo y no habilita acciones automáticas.';

/** Mensaje general de una evaluación de riesgo según su disponibilidad. */
export const RISK_ASSESSMENT_MESSAGES = {
  AVAILABLE:
    'Estimaciones registradas por modelo como apoyo a la revisión manual; no habilitan acciones automáticas.',
  AVAILABLE_WITH_BANDS:
    'Estimaciones registradas por modelo, con su banda relativa, como apoyo a la revisión manual; no habilitan acciones automáticas.',
  NOT_SCORED:
    'Existe evidencia válida de la reserva pero aún no se solicitó la predicción (acción explícita POST .../predictions).',
  NOT_SCORABLE:
    'No es posible estimar sin evidencia temporal de la creación de la reserva; no se genera un score sustituto.',
} as const;

/** Disponibilidad del servicio de predicción (GET /api/v1/health/ml). */
export const ML_SERVICE_MESSAGES = {
  AVAILABLE: 'Servicio de predicción disponible',
  UNAVAILABLE: 'Servicio de predicción no disponible',
  NOT_CONFIGURED: 'Servicio de predicción no configurado',
} as const;

/** La clasificación por `riskLevel` no está habilitada (409 RISK_POLICY_UNAVAILABLE). */
export const RISK_POLICY_UNAVAILABLE_MESSAGE =
  'La clasificación por nivel de riesgo operativo no está habilitada';

/** La política de bandas relativas no está disponible (503 RESEARCH_RISK_POLICY_NOT_READY). */
export const BAND_POLICY_UNAVAILABLE_MESSAGE = 'La política de bandas relativas no está disponible';

/** Motivos de no elegibilidad ligados a la banda relativa (sobreasignación y retención). */
export const RELATIVE_BAND_INELIGIBILITY_MESSAGES = {
  EXPERIMENTAL_BAND_UNAVAILABLE: 'La estimación no tiene una banda relativa asignada',
  PREDICTION_NOT_HIGH: 'La banda relativa de la estimación no es Alta',
  RESEARCH_POLICY_NOT_CURRENT:
    'La estimación corresponde a una política de bandas que ya no está vigente',
} as const;

/** Aviso de la comparación entre la estimación y el resultado observado de la cita. */
export const OUTCOME_COMPARISON_NOTICE =
  'Comparación descriptiva por modelo (binary_outcome_threshold_v1): se considera inasistencia predicha cuando probabilityNoShow >= 0.5. Es un umbral de referencia para contrastar el resultado observado; no constituye una evaluación del desempeño del modelo.';
