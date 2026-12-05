import type { FastifySchema } from 'fastify';
import {
  CommonErrorResponses,
  ListQueryErrorResponses,
  listResponseSchema,
  SpaceRecoveryOutcomeSchema,
  RecordListQuerySchema,
} from '../../../../Shared/http/OperationalHttpSchemas.js';

export const ListSpaceRecoveryOutcomesSchema = {
  tags: ['Operational optimization'],
  summary: 'Listar espacios recuperados registrados',
  description:
    'Lista paginada de resultados de recuperación (spaceRecovered true/false) vinculados a su habilitación para sobreasignación (sin métricas ni reportes). Filtro por fecha de CITA en America/Lima (from/to, máx. 92 días), sede y alcance; orden appointmentAt ASC, reservationId ASC.',
  security: [{ InternalApiKey: [] }],
  querystring: RecordListQuerySchema,
  response: {
    200: listResponseSchema(
      SpaceRecoveryOutcomeSchema,
      'Página de registros y cursor de la siguiente.',
    ),
    ...CommonErrorResponses,
    ...ListQueryErrorResponses,
  },
} as const satisfies FastifySchema;
