import React, { useState } from 'react';
import { VOCABULARY } from './data/vocabulary.js';
import { storage } from './lib/storage.js';
import Home from './components/Home.jsx';
import Flashcards from './components/Flashcards.jsx';
import Quiz from './components/Quiz.jsx';
import Memory from './components/Memory.jsx';
import Match from './components/Match.jsx';
import Browse from './components/Browse.jsx';

const NAV = [
  { id: 'home', label: 'Inicio' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'memory', label: 'Memoria' },
  { id: 'match', label: 'Emparejar' },
  { id: 'browse', label: 'Vocabulario' },
];

export default function App() {
  const [view, setView] = useState('home');
  const [learnedCount, setLearnedCount] = useState(storage.getLearned().size);

  const refreshLearned = () => setLearnedCount(storage.getLearned().size);

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setView('home')}>
          <span className="brand-greek">Κ</span>
          <span className="brand-text">
            <strong>Koiné Vocab Games</strong>
            <small>Vivos para Servir · Griego Koiné</small>
          </span>
        </button>
        <div className="learned-pill" title="Palabras marcadas como aprendidas">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span>
            {learnedCount}/{VOCABULARY.length}
          </span>
        </div>
      </header>

      <nav className="tabs">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={`tab${view === n.id ? ' active' : ''}`}
            onClick={() => setView(n.id)}
          >
            {n.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {view === 'home' && <Home onGo={setView} learnedCount={learnedCount} />}
        {view === 'flashcards' && <Flashcards onProgress={refreshLearned} />}
        {view === 'quiz' && <Quiz />}
        {view === 'memory' && <Memory />}
        {view === 'match' && <Match />}
        {view === 'browse' && <Browse />}
      </main>

      <footer className="footer">
        <span>
          Vocabulario del Curso de Griego Koiné Elemental · Ministerio «Vivos para Servir» · Prof.
          Rolando Y. Desdín García
        </span>
      </footer>
    </div>
  );
}
