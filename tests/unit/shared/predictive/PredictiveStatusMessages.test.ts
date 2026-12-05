import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { RETENTION_INELIGIBILITY_MESSAGES } from '../../../../src/modules/CustomerRetention/Shared/rules/RetentionEligibility.js';
import { OVERBOOKING_INELIGIBILITY_MESSAGES } from '../../../../src/modules/OperationalOptimization/Shared/rules/OverbookingEligibility.js';
import * as messages from '../../../../src/shared/predictive/PredictiveStatusMessages.js';

function publicTexts(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(publicTexts);
  return [];
}

describe('PredictiveStatusMessages', () => {
  it('los textos públicos no presentan el sistema como experimental, provisional ni académico', () => {
    for (const text of publicTexts(messages)) {
      assert.doesNotMatch(
        text,
        /experimental|exploratori|provisional|no validad|pendiente de validaci|research|tesis|sprint|HU-\d/i,
        text,
      );
    }
  });

  it('conserva las restricciones operativas en los avisos de banda y de evaluación', () => {
    assert.match(messages.RELATIVE_BAND_NOTICE, /no habilita acciones automáticas/);
    assert.match(messages.RISK_ASSESSMENT_MESSAGES.AVAILABLE, /no habilitan acciones automáticas/);
    assert.match(messages.OUTCOME_COMPARISON_NOTICE, /binary_outcome_threshold_v1/);
  });

  it('sobreasignación y retención comparten los motivos de banda centralizados', () => {
    for (const [code, text] of Object.entries(messages.RELATIVE_BAND_INELIGIBILITY_MESSAGES)) {
      assert.equal(
        OVERBOOKING_INELIGIBILITY_MESSAGES[code as keyof typeof OVERBOOKING_INELIGIBILITY_MESSAGES],
        text,
      );
      assert.equal(
        RETENTION_INELIGIBILITY_MESSAGES[code as keyof typeof RETENTION_INELIGIBILITY_MESSAGES],
        text,
      );
    }
  });
});
