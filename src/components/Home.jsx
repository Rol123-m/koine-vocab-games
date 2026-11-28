import React from 'react';

const GAMES = [
  {
    id: 'flashcards',
    title: 'Flashcards',
    desc: 'Tarjetas que giran: palabra griega e imagen por un lado, significado por el otro. Marca las difíciles y repásalas aparte.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="14" height="14" rx="2" />
        <path d="M7 3h12a2 2 0 0 1 2 2v12" />
      </svg>
    ),
    color: '#14417B',
  },
  {
    id: 'quiz',
    title: 'Quiz',
    desc: 'Elige el significado correcto entre cuatro opciones. Gana puntos, mantén la racha y supera tu mejor marca.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.2 9a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.1.9-1.1 1.9" />
        <circle cx="12" cy="16.6" r="0.4" fill="currentColor" />
      </svg>
    ),
    color: '#1E63A8',
  },
  {
    id: 'memory',
    title: 'Memoria',
    desc: 'Voltea cartas y encuentra cada pareja: palabra griega con su imagen. Cuantos menos intentos, mejor.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="7" height="9" rx="1.5" />
        <rect x="14" y="4" width="7" height="9" rx="1.5" />
        <path d="M6.5 17h4M17.5 17h4" />
        <path d="M3.5 20h6M14.5 20h6" />
      </svg>
    ),
    color: '#C9A227',
  },
  {
    id: 'match',
    title: 'Emparejar',
    desc: 'Une cada palabra griega con su significado tocando una tarjeta de cada columna. Ronda nueva en cada acierto completo.',
    icon: (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h7M4 16h7" />
        <circle cx="17.5" cy="8" r="2.5" />
        <circle cx="17.5" cy="16" r="2.5" />
        <path d="M11 8h2M11 16h2" />
      </svg>
    ),
    color: '#52667A',
  },
];

export default function Home({ onGo, learnedCount }) {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-left">
          <span className="hero-chip">CURSO DE GRIEGO KOINÉ ELEMENTAL</span>
          <h1>
            Aprende el vocabulario del <em>Griego Koiné</em> jugando
          </h1>
          <p>
            Palabra griega, pronunciación erasmiana, significado e imagen: cuatro formas de fijar
            cada palabra en tu memoria, con flashcards, quiz, memoria y emparejar.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onGo('flashcards')}>
              Empezar a practicar
            </button>
            <button className="btn btn-ghost" onClick={() => onGo('browse')}>
              Ver vocabulario
            </button>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="mini-card">
            <span className="mini-greek">λόγος</span>
            <span className="mini-translit">lógos</span>
            <span className="mini-meaning">palabra · Verbo</span>
          </div>
          <div className="mini-card flip">
            <span className="mini-greek">ἀγάπη</span>
            <span className="mini-translit">agápē</span>
            <span className="mini-meaning">amor</span>
          </div>
          <div className="mini-card">
            <span className="mini-greek">φῶς</span>
            <span className="mini-translit">phôs</span>
            <span className="mini-meaning">luz</span>
          </div>
        </div>
      </section>

      <section className="stats-row">
        <div className="stat-box">
          <b>268</b>
          <span>palabras del curso</span>
        </div>
        <div className="stat-box">
          <b>10+1</b>
          <span>secciones</span>
        </div>
        <div className="stat-box">
          <b>4</b>
          <span>juegos</span>
        </div>
        <div className="stat-box">
          <b>{learnedCount}</b>
          <span>aprendidas</span>
        </div>
      </section>

      <section className="games-grid">
        {GAMES.map((g) => (
          <button key={g.id} className="game-card" onClick={() => onGo(g.id)}>
            <span className="game-icon" style={{ background: `${g.color}1A`, color: g.color }}>
              {g.icon}
            </span>
            <span className="game-title">{g.title}</span>
            <span className="game-desc">{g.desc}</span>
            <span className="game-cta">Jugar</span>
          </button>
        ))}
      </section>
    </div>
  );
}
