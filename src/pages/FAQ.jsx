import { useState, useMemo } from 'react';
import { faq } from '../data/faq';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const types = useMemo(() => [...new Set(faq.map(f => f.type).filter(Boolean))], []);

  const grouped = useMemo(() => {
    const map = {};
    faq.forEach(f => {
      const t = f.type || 'General';
      if (!map[t]) map[t] = [];
      map[t].push(f);
    });
    return map;
  }, []);

  let idx = 0;
  return (
    <>
      <h1 className="page-title">Frequently Asked Questions</h1>
      {Object.entries(grouped).map(([type, questions]) => (
        <div key={type} style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>{type}</h2>
          {questions.map(q => {
            const currentIdx = idx++;
            return (
              <div className="accordion" key={currentIdx}>
                <button
                  className="accordion-header"
                  onClick={() => setOpenIndex(openIndex === currentIdx ? null : currentIdx)}
                >
                  {q.question}
                  <span>{openIndex === currentIdx ? '−' : '+'}</span>
                </button>
                {openIndex === currentIdx && (
                  <div className="accordion-body">
                    <p>{q.answer}</p>
                    {q.detailedAnswer && <p style={{ marginTop: '0.5rem' }}>{q.detailedAnswer}</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}
