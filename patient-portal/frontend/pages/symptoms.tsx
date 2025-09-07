import { useState } from 'react';
import API from '../lib/api';
import Header from '../components/Header';

const symptomOptions = ['fever','cough','chest pain','severe breathlessness','anosmia','fatigue','polyuria','polydipsia','dysuria','frequency'];

export default function SymptomChecker() {
  const [selected, setSelected] = useState<string[]>([]);
  const [freeText, setFreeText] = useState('');
  const [results, setResults] = useState<any>(null);

  const toggle = (s: string) => {
    setSelected(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleSubmit = async () => {
    const res = await API.post('/symptoms/check', { symptoms: selected, freeText });
    setResults(res.data);
  };

  return (
    <div>
      <Header />
      <h2>Symptom Checker</h2>
      <div>
        {symptomOptions.map(s => (
          <label key={s} style={{ marginRight: 8 }}>
            <input type="checkbox" checked={selected.includes(s)} onChange={() => toggle(s)} /> {s}
          </label>
        ))}
      </div>
      <div>
        <textarea placeholder="Describe more..." value={freeText} onChange={e => setFreeText(e.target.value)} />
      </div>
      <button onClick={handleSubmit}>Check</button>

      {results && (
        <div style={{ marginTop: 20 }}>
          <h3>Triage: {results.triage}</h3>
          <p>{results.disclaimer}</p>
          {results.results && results.results.map((r: any) => (
            <div key={r.id}>
              <strong>{r.name}</strong> - Confidence: {r.confidence} <br />
              Reasons: {r.reasons.join(', ')}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
