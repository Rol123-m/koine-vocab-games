import React, { useEffect, useMemo, useState } from 'react';
import { VOCABULARY } from '../data/vocabulary.js';
import { IMAGES } from '../data/images/index.js';
import { storage } from '../lib/storage.js';

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SIZE = 6; // parejas por ronda

export default function Match() {
  const [round, setRound] = useState(0);
  const pool = useMemo(() => VOCABULARY, []);
  const [words, setWords] = useState([]);
  const [meanings, setMeanings] = useState([]);
  const [selectedGreek, setSelectedGreek] = useState(null);
  const [selectedMeaning, setSelectedMeaning] = useState(null);
  const [okPairs, setOkPairs] = useState(new Set());
  const [wrongFlash, setWrongFlash] = useState(false);
  const [errors, setErrors] = useState(0);
  const [best, setBest] = useState(() => storage.getMin('Match'));

  function newRound() {
    const picked = shuffle(pool).slice(0, SIZE);
    setWords(picked);
    setMeanings(shuffle(picked.map((w) => w.meaning)));
    setSelectedGreek(null);
    setSelectedMeaning(null);
    setOkPairs(new Set());
    setErrors(0);
    setRound((r) => r + 1);
  }

  useEffect(() => {
    newRound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (okPairs.size === SIZE) {
      if (storage.getMin('Match') === null || errors < storage.getMin('Match')) {
        storage.setMin('Match', errors);
        setBest(errors);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [okPairs]);

  function tryMatch() {
    if (selectedGreek === null || selectedMeaning === null) return;
    if (words[selectedGreek].meaning === selectedMeaning) {
      const nk = new Set(okPairs);
      nk.add(selectedGreek);
      setOkPairs(nk);
      setSelectedGreek(null);
      setSelectedMeaning(null);
    } else {
      setWrongFlash(true);
      setErrors((e) => e + 1);
      setTimeout(() => {
        setWrongFlash(false);
        setSelectedGreek(null);
        setSelectedMeaning(null);
      }, 550);
    }
  }

  useEffect(() => {
    tryMatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGreek, selectedMeaning]);

  const done = okPairs.size === SIZE;

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <div className="game-hud compact">
          <div className="hud-box">
            Parejas <b>{okPairs.size}/{SIZE}</b>
          </div>
          <div className="hud-box">
            Errores <b>{errors}</b>
          </div>
          <div className="hud-box">
            Mejor <b>{best ?? '—'}</b>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={newRound}>
          Nueva ronda
        </button>
      </div>

      {done && (
        <div className="banner-success">
          ¡Ronda completa con {errors} {errors === 1 ? 'error' : 'errores'}! Toca «Nueva ronda» para
          seguir practicando.
        </div>
      )}

      <p className="match-help">
        Toca una palabra griega y luego su significado. La columna derecha muestra también la imagen
        de ayuda.
      </p>

      <div className="match-grid">
        <div className="match-col">
          {words.map((w, i) => {
            const state = okPairs.has(i) ? ' ok' : selectedGreek === i ? ' sel' : wrongFlash && selectedGreek === i ? ' bad' : '';
            return (
              <button
                key={`g-${w.id}-${round}`}
                className={`match-item${state}`}
                onClick={() => !okPairs.has(i) && setSelectedGreek(i)}
                disabled={okPairs.has(i)}
              >
                <span className="mi-greek">{w.greek}</span>
                <span className="mi-translit">{w.translit}</span>
              </button>
            );
          })}
        </div>
        <div className="match-col">
          {meanings.map((m, i) => {
            const wi = words.findIndex((w) => w.meaning === m);
            const state = okPairs.has(wi) ? ' ok' : selectedMeaning === m ? ' sel' : wrongFlash && selectedMeaning === m ? ' bad' : '';
            const w = words[wi];
            return (
              <button
                key={`m-${round}-${i}`}
                className={`match-item${state}`}
                onClick={() => !okPairs.has(wi) && setSelectedMeaning(m)}
                disabled={wi < 0 || okPairs.has(wi)}
              >
                <img src={IMAGES[w.img]} alt="" loading="lazy" />
                <span className="mi-meaning">{m}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
