export const MIN_COMMON_DIMENSIONS = 3;

const CONFIDENCE_WEIGHTS = { high: 1, medium: 0.75, low: 0.5, "very-low": 0.25 };
const EVIDENCE_WEIGHTS = { L1: 1, L2: 0.8, L3: 0.55, "L2/L3": 0.65 };

function evidenceWeight(level) {
  const key = String(level || "L3").toUpperCase().replaceAll(" ", "");
  if (EVIDENCE_WEIGHTS[key] !== undefined) return EVIDENCE_WEIGHTS[key];
  const parts = key.split("/");
  const values = parts.map(part => EVIDENCE_WEIGHTS[part]).filter(Number.isFinite);
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0.5;
}

export function isUsableDimension(dimension, profileSources = []) {
  if (!dimension || !Number.isFinite(dimension.score) || dimension.score < 0 || dimension.score > 100) return false;
  if (dimension.confidence === "very-low") return false;
  const rationale = String(dimension.rationale || "").trim();
  if (!rationale || /placeholder|não há evidência|nenhuma evidência|not enough evidence/i.test(rationale)) return false;
  const sources = Array.isArray(dimension.sources) ? dimension.sources : profileSources;
  return sources.some(source => typeof source === "string" ? /^https?:\/\//i.test(source) : /^https?:\/\//i.test(source?.url || ""));
}

export function dimensionEvidenceWeight(dimension) {
  const confidence = CONFIDENCE_WEIGHTS[dimension?.confidence] ?? CONFIDENCE_WEIGHTS.low;
  return confidence * evidenceWeight(dimension?.evidenceLevel);
}

export function buildNarrativeProfile(profile, catalogCharacter = null) {
  const dimensions = {};
  for (const [key, dimension] of Object.entries(profile.dimensions || {})) {
    if (!isUsableDimension(dimension, profile.sources || [])) continue;
    const weight = dimensionEvidenceWeight(dimension);
    if (weight <= 0) continue;
    dimensions[key] = { ...dimension, weight };
  }
  const profileTraits = Object.entries(dimensions)
    .sort((a, b) => b[1].score - a[1].score)
    .map(([key, value]) => [key, value.score]);
  return {
    apiId: String(profile.apiId),
    name: profile.name,
    universe: profile.publisher || catalogCharacter?.publisher || "UNIVERSO NÃO IDENTIFICADO",
    identity: profile.identity || null,
    continuity: profile.continuity || "Continuidade não especificada no dossiê.",
    continuityStatus: profile.continuityStatus || "provisional-identity",
    continuityEligible: !/needs-delimitation|identity-or-continuity-needs-review|source-review-pending|catalog-metadata-only|continuity-unresolved/i.test(profile.continuityStatus || ""),
    identityNote: profile.identityNote || null,
    dossier: profile.dossier || null,
    sources: profile.sources || [],
    dimensions,
    validDimensionCount: Object.keys(dimensions).length,
    profileTraits,
    image: catalogCharacter?.image || null,
    biography: catalogCharacter?.biography || {}
  };
}

export function rankNarrativeProfiles(userTraits, profiles, minimum = MIN_COMMON_DIMENSIONS) {
  const ranked = [];
  for (const profile of profiles) {
    if (profile.continuityEligible === false) continue;
    const shared = Object.entries(profile.dimensions || {})
      .filter(([key, dimension]) => Number.isFinite(userTraits[key]) && isUsableDimension(dimension, profile.sources || []))
      .map(([key, dimension]) => ({
        key,
        value: userTraits[key],
        characterValue: dimension.score,
        gap: Math.abs(userTraits[key] - dimension.score),
        weight: dimension.weight ?? dimensionEvidenceWeight(dimension),
        confidence: dimension.confidence,
        evidenceLevel: dimension.evidenceLevel,
        rationale: dimension.rationale,
        sources: dimension.sources || profile.sources || []
      }));
    if (shared.length < minimum) continue;
    const totalWeight = shared.reduce((sum, item) => sum + item.weight, 0);
    if (!totalWeight) continue;
    const weightedSquaredError = shared.reduce((sum, item) => sum + item.weight * item.gap ** 2, 0) / totalWeight;
    const rmsDistance = Math.sqrt(weightedSquaredError);
    const affinity = 100 * Math.exp(-0.5 * (rmsDistance / 25) ** 2);
    const evidenceConfidence = totalWeight / shared.length;
    ranked.push({
      ...profile,
      score: affinity,
      rmsDistance,
      coverage: shared.length,
      coverageLabel: `${shared.length}/8 dimensões`,
      evidenceConfidence,
      shared: shared.sort((a, b) => a.gap - b.gap)
    });
  }
  return ranked.sort((a, b) => b.score - a.score || b.coverage - a.coverage || a.name.localeCompare(b.name) || a.apiId.localeCompare(b.apiId));
}
