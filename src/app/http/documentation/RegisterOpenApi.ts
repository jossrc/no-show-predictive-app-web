import swagger from '@fastify/swagger';
import type { FastifyInstance } from 'fastify';

/** Encolar en la raíz antes de RegisterModules: onRoute alcanza los módulos encapsulados. */
export function registerOpenApi(app: FastifyInstance): void {
  app.register(swagger, {
    mode: 'dynamic',
    convertConstToEnum: false,
    openapi: {
      openapi: '3.1.0',
      info: {
        title: 'DEPI — No-Show Predictive API',
        version: '1.3.0-reservation-import-retention',
        summary: 'Sistema predictivo de inasistencias',
        description:
          'API principal del sistema web predictivo de inasistencias: reservas (PostgreSQL de solo lectura), estimaciones de probabilidad de Random Forest y XGBoost (Python v1/v2), explicaciones SHAP e historial as-of. Dos clasificaciones distintas: (1) riskLevel OPERATIVO, null mientras riskPolicyStatus no sea approved (estado actual: pending_validation; filtrar/ordenar por él ⇒ 409 RISK_POLICY_UNAVAILABLE); (2) experimentalRisk, banda relativa Bajo/Medio/Alto publicada por la política de bandas research_risk_v1_1 de Python v2 para cada modelo por separado (classificationBasis=RESEARCH_PROVISIONAL, approvedBy=null). Las bandas son terciles relativos del score crudo: no son probabilidad de inasistencia ni riesgo clínico, y operationalUseAllowed=false en todo momento. Optimización operativa: marca horarios de banda HIGH como «Habilitado para sobreasignación», registra la asistencia real y la contrasta por modelo, y registra si el espacio gestionado se recuperó; ninguna acción crea/modifica citas en FLOWww. Persistencia 100 % PostgreSQL (ADR-008): las tablas fuente raw_flow/analytics se leen por una conexión de SOLO LECTURA y snapshots, scores y registros de gestión se insertan en tablas propias ml.app_* por una conexión separada con privilegios mínimos (SELECT/INSERT). Incorporación masiva de reservas (CSV/Excel) en tablas propias, integradas al listado, detalle y predicción existentes; y gestión de retención de clientes con reservas próximas de banda relativa HIGH (listado, exportación CSV y registro de acciones, sin envío de comunicaciones). Todos los ejemplos son sintéticos.',
      },
      servers: [{ url: 'http://127.0.0.1:3000', description: 'Servidor de desarrollo' }],
      tags: [
        { name: 'Health', description: 'Comprobaciones públicas de disponibilidad.' },
        { name: 'Reservations', description: 'Listado paginado y detalle factual de reservas.' },
        {
          name: 'Reservation Risk',
          description: 'Consulta de estimaciones guardadas.',
        },
        { name: 'Predictions', description: 'Solicitud explícita e idempotente de inferencia.' },
        {
          name: 'Explanations',
          description: 'Factores SHAP asociados localmente a la salida del modelo.',
        },
        {
          name: 'Client History',
          description: 'Historial temporal con etiqueta proxy NO_SHOW_CANDIDATE.',
        },
        {
          name: 'Prediction Models',
          description:
            'Catálogo de Random Forest y XGBoost independientes y política de bandas relativas (v2).',
        },
        {
          name: 'Reservation import',
          description:
            'Incorporación masiva de reservas desde CSV/Excel (contrato reservation_import_v1) en tablas propias ml.app_*; nunca escribe en raw_flow/analytics ni genera predicciones.',
        },
        {
          name: 'Customer retention',
          description:
            'Clientes con reservas próximas (72 h) y banda relativa HIGH vigente, exportación CSV y registro de acciones de retención (no envía comunicaciones).',
        },
        {
          name: 'Operational optimization',
          description:
            'Habilitación para sobreasignación, resultado real de la cita y espacios recuperados. Registros propios e inmutables; no modifican la agenda de FLOWww.',
        },
      ],
      components: {
        securitySchemes: {
          InternalApiKey: {
            type: 'apiKey',
            in: 'header',
            name: 'x-api-key',
            description:
              'Clave interna (servicio a servicio) para los endpoints de negocio. No es autenticación de usuarios finales; nunca exponerla en el navegador.',
          },
        },
      },
    },
  });
}
