import React, { useState } from 'react';
import type { Answer, Question } from '../types';

interface QuizSessionProps {
  questions: Question[];
  onComplete: (answers: Answer[]) => void;
  onExit: () => void;
}

const QuizSession: React.FC<QuizSessionProps> = ({ questions, onComplete, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const question = questions[currentIndex];
  if (!question) return null;

  const isAnswered = selected !== null;
  const isLast = currentIndex === questions.length - 1;
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const choose = (index: number) => {
    if (isAnswered) return;
    setSelected(index);
    setAnswers(prev => [
      ...prev,
      { questionId: question.id, selectedIndex: index, points: question.weights?.[index] ?? 0 },
    ]);
  };

  const next = () => {
    if (isLast) {
      onComplete(answers);
      return;
    }
    setCurrentIndex(i => i + 1);
    setSelected(null);
    // Zur neuen Frage nach oben springen, sonst bleibt man unten beim Knopf stehen
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('ki-check-app')?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
  };

  return (
    <div className="quiz-panel quiz-question">
      {/* Kopf: Thema und Fortschritt */}
      <div className="quiz-question-bar">
        <span className="quiz-kicker">
          {question.category}
        </span>
        <span className="quiz-question-count">
          Frage {currentIndex + 1} von {questions.length}
        </span>
      </div>
      <progress className="quiz-progress" value={progress} max={100} aria-label="Fortschritt" />

      {/* Frage */}
      <div className="quiz-question-main">
        <h3 className="quiz-question-title">
          {question.question}
        </h3>

        <div className="quiz-options">
          {question.options.map((option, idx) => {
            let cls = 'quiz-option text-left ';
            if (!isAnswered) {
              cls += 'quiz-option-open';
            } else if (idx === selected) {
              cls += 'quiz-option-selected';
            } else {
              cls += 'quiz-option-answered';
            }
            return (
              <button key={idx} onClick={() => choose(idx)} disabled={isAnswered} className={cls}>
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered ? (
        <div className="quiz-feedback">
          <div className="quiz-tip">
            <p className="font-semibold text-[#132B2C] text-lg mb-2">Tipp</p>
            <p className="text-lg leading-relaxed">{question.feedback[selected ?? 0]}</p>
          </div>
          <button
            onClick={next}
            {...(isLast ? { 'data-umami-event': 'KI-Check fertig' } : {})}
            className="editorial-button editorial-button-primary quiz-next-button"
          >
            {isLast ? 'Zum Ergebnis →' : 'Nächste Frage →'}
          </button>
        </div>
      ) : (
        <button
          onClick={onExit}
          className="quiz-exit"
        >
          Abbrechen
        </button>
      )}
    </div>
  );
};

export default QuizSession;
