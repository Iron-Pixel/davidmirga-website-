import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { levels, questions, topics, type Topic } from './alltagQuestions';

export default function AlltagCheck({ children }: { children?: ReactNode }) {
  const [view, setView] = useState<'start' | 'question' | 'result'>('start');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const question = questions[index];
  const confirmed = answers[index] !== undefined;

  useEffect(() => {
    if (view !== 'start') heading.current?.focus();
  }, [view, index]);

  useEffect(() => {
    if (view === 'question' && confirmed) feedback.current?.focus();
  }, [view, confirmed]);

  function start() {
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setView('question');
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selected === null || confirmed) return;
    setAnswers(current => current.length === index ? [...current, selected] : current);
  }

  function next() {
    if (index + 1 === questions.length) {
      setView('result');
    } else {
      setSelected(null);
      setIndex(index + 1);
    }
  }

  if (view === 'start') {
    return (
      <div className="quiz-panel alltag-quiz">
        {children}
        <h2>So läuft der Check ab</h2>
        <p>15 Fragen in drei Stufen. Nach jeder Antwort bekommst du eine kurze Erklärung. Am Ende siehst du deine Stärken und einen passenden nächsten Schritt.</p>
        <p className="alltag-levels">{levels.join(' · ')}</p>
        <button type="button" className="editorial-button editorial-button-primary" onClick={start}>Alltagscheck starten</button>
      </div>
    );
  }

  if (view === 'result') {
    const scores = (Object.keys(topics) as Topic[]).map(topic => {
      const matching = questions.map((item, i) => ({ item, i })).filter(({ item }) => item.topic === topic);
      return {
        topic,
        total: matching.length,
        correct: matching.filter(({ item, i }) => answers[i] === item.correct).length,
      };
    });
    const correctTotal = scores.reduce((total, score) => total + score.correct, 0);
    const highest = Math.max(...scores.map(score => score.correct));
    const lowest = Math.min(...scores.map(score => score.correct));
    const nextTopic = scores.find(score => score.correct === lowest) ?? scores[0];
    const strengths = scores.filter(score => score.correct === highest).map(score => topics[score.topic].label);
    const recommendation = correctTotal === questions.length
      ? { lesson: 'Dein Abschlussfall im KI-Grundkurs', path: '4-5-ihr-abschlussfall-mensch-ki' }
      : topics[nextTopic.topic];

    return (
      <div className="quiz-panel alltag-quiz">
        <h2 ref={heading} tabIndex={-1}>Dein Ergebnis</h2>
        <p><strong>{correctTotal} von {questions.length} richtig</strong></p>
        {highest > lowest && <p>Hier warst du am stärksten. {strengths.join(' · ')}</p>}
        <ul className="alltag-results" aria-label="Ergebnis je Thema">
          {scores.map(score => <li key={score.topic}><span>{topics[score.topic].label}</span><strong>{score.correct} / {score.total}</strong></li>)}
        </ul>
        <p>{correctTotal === questions.length ? 'Lust auf einen ganzen Fall?' : 'Hier kannst du als Nächstes üben.'}</p>
        <a className="editorial-link" href={'https://www.caie.at/kurs/' + recommendation.path} target="_blank" rel="noopener noreferrer">{recommendation.lesson} <span aria-hidden="true">↗</span></a>
        <button type="button" className="editorial-button alltag-retry" onClick={start}>Check wiederholen</button>
      </div>
    );
  }

  return (
    <div className="quiz-panel alltag-quiz">
      <div className="alltag-progress-label"><span>Frage {index + 1} von {questions.length}</span><span>{question.level}</span></div>
      <progress aria-label="Fortschritt" value={index + Number(confirmed)} max={questions.length} />
      <form onSubmit={confirm}>
        <h2 ref={heading} tabIndex={-1} id="alltag-question">{question.prompt}</h2>
        <fieldset aria-labelledby="alltag-question" disabled={confirmed}>
          {question.options.map((option, i) => {
            const isCorrect = confirmed && i === question.correct;
            const isWrong = confirmed && selected === i && !isCorrect;
            return (
              <label key={option} className="alltag-option" data-state={isCorrect ? 'correct' : isWrong ? 'wrong' : undefined}>
                <input type="radio" name="alltag-answer" value={i} checked={selected === i} onChange={() => setSelected(i)} />
                <span>{option}{isCorrect && <strong> Richtige Antwort</strong>}{isWrong && <strong> Deine Antwort</strong>}</span>
              </label>
            );
          })}
        </fieldset>
        {confirmed ? (
          <div className="alltag-feedback" tabIndex={-1} ref={feedback}>
            <p><strong>{selected === question.correct ? 'Richtig.' : 'Hier ist die bessere Wahl.'}</strong> {question.feedback}</p>
            <button type="button" className="editorial-button editorial-button-primary" onClick={next}>
              {index + 1 === questions.length ? 'Ergebnis ansehen' : 'Nächste Frage'}
            </button>
          </div>
        ) : (
          <button type="submit" className="editorial-button editorial-button-primary" disabled={selected === null}>Antwort prüfen</button>
        )}
      </form>
    </div>
  );
}
