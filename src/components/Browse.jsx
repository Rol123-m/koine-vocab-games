import React, { useMemo, useState } from 'react';
import { VOCABULARY } from '../data/vocabulary.js';
import { IMAGES } from '../data/images/index.js';
import { storage } from '../lib/storage.js';

const WEEKS = [
  { id: 'all', label: 'Todas' },
  ...Array.from({ length: 10 }, (_, i) => ({ id: `w${i + 1}`, label: `Semana ${i + 1}` })),
  { id: 'amp', label: 'Ampliación' },
];

export default function Browse() {
  const [week, setWeek] = useState('all');
  const [query, setQuery] = useState('');
  const learned = storage.getLearned();

  const list = useMemo(() => {
    let l = VOCABULARY;
    if (week === 'amp') l = l.filter((w) => w.week === null);
    else if (week !== 'all') l = l.filter((w) => w.week === parseInt(week.slice(1), 10));
    const q = query.trim().toLowerCase();
    if (q) {
      l = l.filter(
        (w) =>
          w.greek.toLowerCase().includes(q) ||
          w.translit.toLowerCase().includes(q) ||
          w.meaning.toLowerCase().includes(q)
      );
    }
    return l;
  }, [week, query]);

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <div className="chips scroll-x">
          {WEEKS.map((w) => (
            <button
              key={w.id}
              className={`chip${week === w.id ? ' chip-on' : ''}`}
              onClick={() => setWeek(w.id)}
            >
              {w.label}
            </button>
          ))}
        </div>
        <input
          className="search"
          type="search"
          placeholder="Buscar palabra o significado…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="browse-count">{list.length} palabras</div>

      <div className="browse-grid">
        {list.map((w) => (
          <div key={w.id} className={`browse-card${learned.has(w.id) ? ' learned' : ''}`}>
            <img src={IMAGES[w.img]} alt="" loading="lazy" />
            <div className="bc-body">
              <div className="bc-greek">{w.greek}</div>
              <div className="bc-translit">{w.translit}</div>
              <div className="bc-meaning">{w.meaning}</div>
            </div>
            <span className={`bc-chip${w.week ? '' : ' amp'}`}>
              {w.week ? `S${w.week}` : 'Ampl.'}
            </span>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <div className="empty-state">
          <h2>Sin resultados</h2>
          <p>Prueba con otra búsqueda o elige otra sección.</p>
        </div>
      )}
    </div>
  );
}
