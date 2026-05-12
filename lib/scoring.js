/**
 * Scoring Engine for Schein's Career Orientations Inventory
 * 
 * Scoring Method:
 * 1. Each question rated 1-6
 * 2. User selects 3 "most true" items → each gets +4 bonus
 * 3. Sum each anchor's 5 items (with bonuses) → divide by 5
 * 4. Rank anchors by average score
 */

const ANCHOR_CODES = ['TF', 'GM', 'AU', 'SE', 'EC', 'SV', 'CH', 'LS'];

const ANCHOR_NAMES = {
  TF: 'Technical/Functional Competence',
  GM: 'General Managerial Competence',
  AU: 'Autonomy/Independence',
  SE: 'Security/Stability',
  EC: 'Entrepreneurial Creativity',
  SV: 'Service/Dedication to a Cause',
  CH: 'Pure Challenge',
  LS: 'Lifestyle',
};

const ANCHOR_ITEMS = {
  TF: [1, 9, 17, 25, 33],
  GM: [2, 10, 18, 26, 34],
  AU: [3, 11, 19, 27, 35],
  SE: [4, 12, 20, 28, 36],
  EC: [5, 13, 21, 29, 37],
  SV: [6, 14, 22, 30, 38],
  CH: [7, 15, 23, 31, 39],
  LS: [8, 16, 24, 32, 40],
};

/**
 * Calculate anchor scores from responses
 * @param {Object} responses - { questionId: rating } (1-6 scale)
 * @param {number[]} topThree - Array of 3 question IDs that are "most true"
 * @returns {Object} Scoring results
 */
export function calculateScores(responses, topThree = []) {
  const anchorScores = {};
  const anchorRawSums = {};

  for (const code of ANCHOR_CODES) {
    const items = ANCHOR_ITEMS[code];
    let sum = 0;

    for (const itemId of items) {
      let score = responses[itemId] || 0;
      // Add +4 bonus if this item is in the top 3
      if (topThree.includes(itemId)) {
        score += 4;
      }
      sum += score;
    }

    anchorRawSums[code] = sum;
    anchorScores[code] = parseFloat((sum / 5).toFixed(2));
  }

  // Sort anchors by score (descending)
  const ranked = ANCHOR_CODES
    .map(code => ({
      code,
      name: ANCHOR_NAMES[code],
      score: anchorScores[code],
      rawSum: anchorRawSums[code],
    }))
    .sort((a, b) => b.score - a.score);

  const primary = ranked[0];
  const secondary = ranked[1];

  // Normalize scores for radar chart (0-100 scale)
  const maxPossible = (6 * 5 + 4 * 3) / 5; // Max if all 5 items scored 6 and 3 had bonus
  const normalizedScores = {};
  for (const code of ANCHOR_CODES) {
    normalizedScores[code] = Math.min(100, Math.round((anchorScores[code] / 8.4) * 100));
  }

  return {
    scores: anchorScores,
    rawSums: anchorRawSums,
    ranked,
    primary,
    secondary,
    normalizedScores,
  };
}

export { ANCHOR_CODES, ANCHOR_NAMES, ANCHOR_ITEMS };
