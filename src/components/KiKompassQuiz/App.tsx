import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import QuizSession from './components/QuizSession';
import ResultsView from './components/ResultsView';
import { STATUS_QUESTIONS } from './data/statusQuestions';
import type { Answer } from './types';

type View = 'start' | 'quiz' | 'result';

const MAX_POINTS = STATUS_QUESTIONS.length * 5;

export default function App({ children }: { children?: ReactNode }) {
  const [view, setView] = useState<View>('start');
  const [answers, setAnswers] = useState<Answer[]>([]);

  const previousView = useRef(view);
  const app = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previousView.current === view) return;
    previousView.current = view;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    app.current?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
  }, [view]);

  const start = () => {
    setAnswers([]);
    setView('quiz');
  };

  const finish = (result: Answer[]) => {
    setAnswers(result);
    setView('result');
  };

  return (
    <div ref={app} id="ki-check-app" data-view={view} className="scroll-mt-24 text-[#132B2C]">
      {view === 'start' && (
        <div className="quiz-panel quiz-start">
          {children}
          <p className="quiz-kicker">
            {STATUS_QUESTIONS.length} Fragen · ca. 2 Minuten
          </p>
          <h2 className="quiz-start-title">
            Wo steht dein Unternehmen bei KI?
          </h2>
          <button
            onClick={start}
            data-umami-event="KI-Check Start"
            className="editorial-button editorial-button-primary quiz-start-button"
          >
            Check starten <span aria-hidden="true">→</span>
          </button>
          <p className="quiz-start-summary">
            Du beantwortest 10 Fragen zu Strategie, Daten, Sicherheit und Team. Am Ende siehst du, auf welcher von fünf Stufen dein Unternehmen steht und was ein sinnvoller nächster Schritt ist. Ohne Anmeldung.
          </p>
        </div>
      )}

      {view === 'quiz' && (
        <QuizSession
          questions={STATUS_QUESTIONS}
          onComplete={finish}
          onExit={() => setView('start')}
        />
      )}

      {view === 'result' && (
        <ResultsView answers={answers} maxPoints={MAX_POINTS} onRetry={start} />
      )}
    </div>
  );
}
