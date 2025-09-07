// backend/src/routes/symptoms.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Simple rule-based + toy ML-like scoring (deterministic)
const CONDITIONS = [
  { id: 'covid', name: 'COVID-19 or viral URI', keywords: ['fever','cough','anosmia'] },
  { id: 'dm', name: 'Uncontrolled diabetes / hyperglycemia', keywords: ['polyuria','polydipsia','fatigue'] },
  { id: 'uti', name: 'Urinary tract infection', keywords: ['dysuria','frequency','suprapubic'] },
  { id: 'mi', name: 'Possible myocardial infarction (RED FLAG)', keywords: ['chest pain','sweating','radiation'] }
];

// Helper to check red flags
function checkRedFlags(symptoms, freeText) {
  const lower = freeText ? freeText.toLowerCase() : '';
  if (symptoms.includes('chest pain') || lower.includes('chest pain')) {
    return { red: true, reason: 'Chest pain detected – possible emergency' };
  }
  if (symptoms.includes('severe breathlessness') || lower.includes('severe breathlessness')) {
    return { red: true, reason: 'Severe breathlessness detected – possible emergency' };
  }
  if (symptoms.includes('altered consciousness') || lower.includes('altered consciousness')) {
    return { red: true, reason: 'Altered consciousness detected – possible emergency' };
  }
  return { red: false };
}

// Simple scoring function
function scoreConditions(symptoms, freeText) {
  return CONDITIONS.map(cond => {
    let score = 0;
    cond.keywords.forEach(k => {
      if (symptoms.includes(k) || (freeText && freeText.toLowerCase().includes(k))) {
        score += 1;
      }
    });
    const confidence = Math.min(1, score / cond.keywords.length); // 0–1
    return {
      id: cond.id,
      name: cond.name,
      confidence: parseFloat(confidence.toFixed(2)),
      reasons: cond.keywords.filter(k => symptoms.includes(k) || (freeText && freeText.toLowerCase().includes(k)))
    };
  }).sort((a,b) => b.confidence - a.confidence);
}

// POST /api/symptoms/check
router.post('/check', auth, (req,res) => {
  const { symptoms = [], freeText = '' } = req.body;

  // 1️⃣ Check red flags
  const redFlag = checkRedFlags(symptoms, freeText);
  if (redFlag.red) {
    return res.json({
      triage: 'red',
      message: redFlag.reason,
      results: [],
      disclaimer: 'This is not a professional diagnosis. Seek emergency care immediately.'
    });
  }

  // 2️⃣ Score conditions
  const results = scoreConditions(symptoms, freeText);

  // 3️⃣ Return response
  res.json({
    triage: 'yellow',
    results,
    disclaimer: 'This is not a professional diagnosis. See a doctor for confirmation.'
  });
});

module.exports = router;
