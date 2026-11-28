import React, { useEffect, useMemo, useState } from 'react';
import { VOCABULARY } from '../data/vocabulary.js';
import { IMAGES } from '../data/images/index.js';
import { storage } from '../lib/storage.js';

const TOTAL = 10;

function pickWords(n, pool) {
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

function buildQuestion(pool) {
  const words = pickWords(4, pool);
  const answer = words[0];
  const options = words.map((w) => w.meaning);
  // mezcla opciones
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { answer, options };
}

export default function Quiz() {
  const [round, setRound] = useState(0);
  const pool = useMemo(() => VOCABULARY, []);
  const [questions, setQuestions] = useState(() => Array.from({ length: TOTAL }, () => buildQuestion(pool)));
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState(storage.getBest('Quiz'));

  const q = questions[qIndex];

  useEffect(() => {
    if (finished && score > storage.getBest('Quiz')) {
      storage.setBest('Quiz', score);
      setBest(score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  function choose(opt) {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.answer.meaning) {
      setScore((s) => s + 100 + streak * 20);
      setStreak((s) => {
        const ns = s + 1;
        setMaxStreak((m) => Math.max(m, ns));
        return ns;
      });
    } else {
      setStreak(0);
    }
    setTimeout(() => {
      if (qIndex + 1 >= TOTAL) {
        setFinished(true);
      } else {
        setQIndex((i) => i + 1);
        setSelected(null);
      }
    }, 900);
  }

  function restart() {
    setQuestions(Array.from({ length: TOTAL }, () => buildQuestion(pool)));
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setFinished(false);
    setRound((r) => r + 1);
  }

  const img = IMAGES[q.answer.img];

  return (
    <div className="panel">
      {!finished ? (
        <>
          <div className="game-hud">
            <div className="hud-box">
              Pregunta <b>{qIndex + 1}/{TOTAL}</b>
            </div>
            <div className="hud-box hud-score">
              Puntos <b>{score}</b>
            </div>
            <div className={`hud-box hud-streak${streak >= 3 ? ' hot' : ''}`}>
              Racha <b>{streak}</b>
            </div>
            <div className="hud-box">
              Mejor <b>{best}</b>
            </div>
          </div>
          <div className="progress">
            <div className="progress-fill" style={{ width: `${((qIndex + 1) / TOTAL) * 100}%` }} />
          </div>

          <div className="quiz-question">
            <div className="quiz-img">
              <img src={img} alt="" loading="lazy" />
            </div>
            <div className="quiz-greek">{q.answer.greek}</div>
            <div className="quiz-translit">{q.answer.translit}</div>
            <p className="quiz-prompt">¿Qué significa?</p>
          </div>

          <div className="quiz-options">
            {q.options.map((opt) => {
              let cls = 'opt';
              if (selected !== null) {
                if (opt === q.answer.meaning) cls += ' correct';
                else if (opt === selected) cls += ' wrong';
                else cls += ' faded';
              }
              return (
                <button key={opt} className={cls} onClick={() => choose(opt)} disabled={selected !== null}>
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="result">
          <h2>¡Ronda terminada!</h2>
          <div className="result-score">
            <b>{score}</b>
            <span>puntos</span>
          </div>
          <p>
            Aciertos en racha máxima: <strong>{maxStreak}</strong> · Mejor marca:{' '}
            <strong>{best}</strong>
          </p>
          <button className="btn btn-primary" onClick={restart}>
            Jugar otra ronda
          </button>
        </div>
      )}
    </div>
  );
}
