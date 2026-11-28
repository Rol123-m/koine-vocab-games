import React, { useEffect, useMemo, useState } from 'react';
import { VOCABULARY } from '../data/vocabulary.js';
import { IMAGES } from '../data/images/index.js';
import { storage } from '../lib/storage.js';

const LEVELS = [
  { id: 6, label: '6 parejas' },
  { id: 8, label: '8 parejas' },
  { id: 10, label: '10 parejas' },
];

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Memory() {
  const [pairs, setPairs] = useState(6);
  const [round, setRound] = useState(0);
  const [deck, setDeck] = useState([]);
  const [flipped, setFlipped] = useState([]); // índices volteados
  const [matched, setMatched] = useState(new Set());
  const [attempts, setAttempts] = useState(0);
  const [best, setBest] = useState(() => storage.getMin('Memory'));

  const pool = useMemo(() => VOCABULARY, []);

  function newRound() {
    const picked = shuffle(pool).slice(0, pairs);
    const cards = [];
    picked.forEach((w, i) => {
      cards.push({ key: `${w.id}-g`, wid: w.id, kind: 'greek', word: w });
      cards.push({ key: `${w.id}-i`, wid: w.id, kind: 'image', word: w });
    });
    setDeck(shuffle(cards));
    setFlipped([]);
    setMatched(new Set());
    setAttempts(0);
  }

  useEffect(() => {
    newRound();
    setRound((r) => r + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pairs]);

  function flip(i) {
    if (flipped.length >= 2 || flipped.includes(i) || matched.has(deck[i].wid)) return;
    const next = [...flipped, i];
    setFlipped(next);
    if (next.length === 2) {
      const [a, b] = next;
      setAttempts((n) => n + 1);
      if (deck[a].wid === deck[b].wid) {
        setTimeout(() => {
          setMatched((m) => {
            const nm = new Set(m);
            nm.add(deck[a].wid);
            return nm;
          });
          setFlipped([]);
        }, 450);
      } else {
        setTimeout(() => setFlipped([]), 950);
      }
    }
  }

  // fin de partida
  useEffect(() => {
    if (deck.length && matched.size === deck.length / 2) {
      if (storage.getMin('Memory') === null || attempts < storage.getMin('Memory')) {
        storage.setMin('Memory', attempts);
        setBest(attempts);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matched]);

  const done = deck.length > 0 && matched.size === deck.length / 2;

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <div className="chips">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              className={`chip${pairs === l.id ? ' chip-on' : ''}`}
              onClick={() => setPairs(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm" onClick={newRound}>
          Nueva partida
        </button>
      </div>

      <div className="game-hud">
        <div className="hud-box">
          Parejas <b>{matched.size}/{pairs}</b>
        </div>
        <div className="hud-box">
          Intentos <b>{attempts}</b>
        </div>
        <div className="hud-box">
          Mejor <b>{best ?? '—'}</b>
        </div>
      </div>

      {done && (
        <div className="banner-success">
          ¡Completado en {attempts} intentos! Toca «Nueva partida» para jugar de nuevo.
        </div>
      )}

      <div className={`mem-grid mem-${pairs}`}>
        {deck.map((c, i) => {
          const isUp = flipped.includes(i) || matched.has(c.wid);
          const isMatched = matched.has(c.wid);
          return (
            <button
              key={`${c.key}-${round}`}
              className={`mem-card${isUp ? ' up' : ''}${isMatched ? ' matched' : ''}`}
              onClick={() => flip(i)}
            >
              <div className="mem-inner">
                <div className="mem-face mem-back">
                  <span className="mem-logo">Κ</span>
                </div>
                <div className="mem-face mem-front">
                  {c.kind === 'greek' ? (
                    <>
                      <span className="mem-greek">{c.word.greek}</span>
                      <span className="mem-translit">{c.word.translit}</span>
                    </>
                  ) : (
                    <img src={IMAGES[c.word.img]} alt="" loading="lazy" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
