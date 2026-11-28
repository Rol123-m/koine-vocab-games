import React, { useEffect, useMemo, useRef, useState } from 'react';
import { VOCABULARY } from '../data/vocabulary.js';
import { IMAGES } from '../data/images/index.js';
import { storage } from '../lib/storage.js';

const WEEKS = [
  { id: 'all', label: 'Todas' },
  ...Array.from({ length: 10 }, (_, i) => ({ id: `w${i + 1}`, label: `Semana ${i + 1}` })),
  { id: 'amp', label: 'Ampliación' },
  { id: 'diff', label: 'Difíciles' },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards({ onProgress }) {
  const [week, setWeek] = useState('all');
  const [shuffled, setShuffled] = useState(false);
  const [mixSeed, setMixSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [meaningFront, setMeaningFront] = useState(false);
  const difficult = storage.getDifficult();
  const learned = storage.getLearned();

  const baseDeck = useMemo(() => {
    if (week === 'all') return VOCABULARY;
    if (week === 'amp') return VOCABULARY.filter((w) => w.week === null);
    if (week === 'diff') return VOCABULARY.filter((w) => difficult.has(w.id));
    const n = parseInt(week.slice(1), 10);
    return VOCABULARY.filter((w) => w.week === n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week, mixSeed]);

  const deck = useMemo(() => (shuffled ? shuffle(baseDeck) : baseDeck), [baseDeck, shuffled]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [deck]);

  const word = deck[index];

  function go(delta) {
    setFlipped(false);
    setIndex((i) => Math.min(deck.length - 1, Math.max(0, i + delta)));
  }

  function markLearned() {
    if (!word) return;
    storage.addLearned(word.id);
    onProgress();
    go(1);
  }

  function markDifficult() {
    if (!word) return;
    storage.toggleDifficult(word.id);
  }

  if (!word) {
    return (
      <div className="panel">
        <div className="empty-state">
          <h2>Sin tarjetas</h2>
          <p>Elige otra sección o marca palabras como difíciles para repasarlas aquí.</p>
        </div>
      </div>
    );
  }

  const img = IMAGES[word.img];
  const isLearned = learned.has(word.id);
  const isDiff = difficult.has(word.id);
  const pct = ((index + 1) / deck.length) * 100;

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <div className="chips">
          {WEEKS.map((w) => (
            <button
              key={w.id}
              className={`chip${week === w.id ? ' chip-on' : ''}`}
              onClick={() => {
                setWeek(w.id);
                setShuffled(false);
              }}
            >
              {w.label}
            </button>
          ))}
        </div>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setShuffled(true);
            setMixSeed((s) => s + 1);
          }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
          </svg>
          Mezclar
        </button>
      </div>

      <div className="fc-meta">
        <span>
          Tarjeta {index + 1} de {deck.length}
        </span>
        <button
          className={`mini-star${isDiff ? ' on' : ''}`}
          onClick={markDifficult}
          title="Marcar como difícil"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill={isDiff ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
          </svg>
        </button>
      </div>
      <div className="progress">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className={`fc-scene${flipped ? ' flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
        <div className="fc-card">
          {/* frente */}
          <div className="fc-face fc-front">
            {meaningFront ? (
              <>
                <div className="fc-meaning">{word.meaning}</div>
                <div className="fc-hint">Toca la tarjeta para ver la palabra griega</div>
              </>
            ) : (
              <>
                <div className="fc-img">
                  <img src={img} alt="" loading="lazy" />
                </div>
                <div className="fc-greek">{word.greek}</div>
                <div className="fc-translit">{word.translit}</div>
                <div className="fc-hint">Toca la tarjeta para ver el significado</div>
              </>
            )}
          </div>
          {/* reverso */}
          <div className="fc-face fc-back">
            {meaningFront ? (
              <>
                <div className="fc-img">
                  <img src={img} alt="" loading="lazy" />
                </div>
                <div className="fc-greek">{word.greek}</div>
                <div className="fc-translit">{word.translit}</div>
                <div className="fc-hint">Toca para volver</div>
              </>
            ) : (
              <>
                <div className="fc-img small">
                  <img src={img} alt="" loading="lazy" />
                </div>
                <div className="fc-meaning">{word.meaning}</div>
                <div className="fc-greek dim">
                  {word.greek} · {word.translit}
                </div>
                <div className="fc-hint">Toca para volver</div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="fc-controls">
        <button className="btn btn-ghost" onClick={() => go(-1)} disabled={index === 0}>
          Anterior
        </button>
        <button className="btn btn-danger" onClick={markDifficult}>
          Repasar luego
        </button>
        <button className="btn btn-success" onClick={markLearned}>
          La sé
        </button>
        <button className="btn btn-primary" onClick={() => go(1)} disabled={index === deck.length - 1}>
          Siguiente
        </button>
      </div>

      <div className="fc-switch">
        <button className={`chip${!meaningFront ? ' chip-on' : ''}`} onClick={() => setMeaningFront(false)}>
          Palabra al frente
        </button>
        <button className={`chip${meaningFront ? ' chip-on' : ''}`} onClick={() => setMeaningFront(true)}>
          Significado al frente
        </button>
      </div>
      {isLearned && <div className="learned-note">Esta palabra está marcada como aprendida</div>}
    </div>
  );
}
