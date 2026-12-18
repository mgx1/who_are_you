export const PROFILE_DIMENSION_COUNT = 8;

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

/**
 * Ranks every supplied profile. Missing dimensions are unknown, never mismatches.
 * Raw affinity is calculated only from evidenced dimensions. To avoid sparse profiles
 * receiving extreme scores from one lucky match, their raw affinity is shrunk toward
 * the per-answer mean of profiles with at least three comparable dimensions.
 * Coverage is a reliability indicator, not a bonus or penalty: it controls only how
 * far a partial observation may move away from the neutral cohort baseline.
 */
export function rankNarrativeProfiles(userTraits, profiles, options = {}) {
  const dimensionCount = Math.max(1, Object.keys(userTraits || {}).length || PROFILE_DIMENSION_COUNT);
  const scored = profiles.map(profile => {
    const isPartial = Object.keys(profile.dimensions || {}).length < dimensionCount;
    const profileSpecificTraits = options.partialUserTraitsByProfile?.[String(profile.apiId)];
    const comparisonTraits = isPartial && profileSpecificTraits
      ? profileSpecificTraits
      : isPartial && options.partialUserTraits ? options.partialUserTraits : userTraits;
    const shared = Object.entries(profile.dimensions || {})
      .filter(([key, dimension]) => Number.isFinite(comparisonTraits[key]) && isUsableDimension(dimension, profile.sources || []))
      .map(([key, dimension]) => ({
        key,
        value: comparisonTraits[key],
        characterValue: dimension.score,
        gap: Math.abs(comparisonTraits[key] - dimension.score),
        weight: dimension.weight ?? dimensionEvidenceWeight(dimension),
        confidence: dimension.confidence,
        evidenceLevel: dimension.evidenceLevel,
        rationale: dimension.rationale,
        sources: dimension.sources || profile.sources || []
      }));
    const totalWeight = shared.reduce((sum, item) => sum + item.weight, 0);
    const weightedMeanAbsoluteGap = totalWeight
      ? shared.reduce((sum, item) => sum + item.weight * item.gap, 0) / totalWeight
      : null;
    const rawAffinity = weightedMeanAbsoluteGap === null
      ? null
      : 100 * Math.exp(-0.5 * (weightedMeanAbsoluteGap / 25) ** 2);
    return {
      ...profile,
      comparisonMode: isPartial && profileSpecificTraits ? "character-targeted-questions" : isPartial && options.partialUserTraits ? "starred-questions" : "original-questions",
      coverage: shared.length,
      coverageLabel: `${shared.length}/${dimensionCount} dimensões`,
      evidenceConfidence: shared.length ? totalWeight / shared.length : 0,
      meanAbsoluteGap: weightedMeanAbsoluteGap,
      rawAffinity,
      shared: shared.sort((a, b) => a.gap - b.gap)
    };
  });

  // Use adequately observed profiles to estimate what "unknown" should score
  // for this particular answer vector. This avoids assigning missing data a fake 50
  // on any personality dimension and avoids rewarding or punishing absent fields.
  const priorPool = scored.filter(item => item.coverage >= Math.min(3, dimensionCount) && Number.isFinite(item.rawAffinity));
  const priorScore = priorPool.length
    ? priorPool.reduce((sum, item) => sum + item.rawAffinity, 0) / priorPool.length
    : 50;

  const ranked = scored.map(item => {
    // Earlier calibration shrank a one-dimension profile to ~35% of its observed
    // affinity difference. That made partial dossiers almost unable to win.
    // Moderate calibration: a one-dimension dossier retains ~51.5% of its
    // observed affinity difference. This gives sparse profiles a real chance
    // without letting the four partial dossiers dominate the winner pool.
    const standardCoverageFactor = item.coverage === 0
      ? 0
      : 0.25 + 0.75 * Math.sqrt(Math.min(1, item.coverage / dimensionCount));
    // Character-targeted questions are intentionally more influential for the
    // exact profile they were written for. Simulation calibrated this at 0.75.
    const coverageFactor = item.comparisonMode === "character-targeted-questions"
      ? Math.max(standardCoverageFactor, 0.75)
      : standardCoverageFactor;
    const score = item.rawAffinity === null
      ? priorScore
      : priorScore + (item.rawAffinity - priorScore) * coverageFactor;
    return {
      ...item,
      score: Math.max(0, Math.min(100, score)),
      neutralBaseline: priorScore,
      coverageFactor
    };
  });

  return ranked.sort((a, b) => {
    const scoreDifference = b.score - a.score;
    if (Math.abs(scoreDifference) > 1e-9) return scoreDifference;
    // In a true numerical tie, prefer a profile with actual evidence, then give
    // the less-covered documented profile the opportunity it previously lacked.
    return Number(b.coverage > 0) - Number(a.coverage > 0) ||
      a.coverage - b.coverage ||
      b.evidenceConfidence - a.evidenceConfidence ||
      a.name.localeCompare(b.name) ||
      a.apiId.localeCompare(b.apiId);
  });
}
