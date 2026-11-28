import React, { useEffect } from 'react';
import type { Answer, Stage } from '../types';

interface ResultsViewProps {
  answers: Answer[];
  maxPoints: number;
  onRetry: () => void;
}

interface StageInfo {
  name: string;
  text: string; // Vorschlag von Claude, 27.11., von Dave noch zu bestätigen
  link: { href: string; label: string; external?: boolean };
}

const NEWS = { href: '/ki-presse-news', label: 'Zu den KI-Wochen-News' };
// O-15 (27.11.2026): Stufe 1-3 zur ehrenamtlichen KI-Sprechstunde auf caie.at
const SPRECHSTUNDE = { href: 'https://www.caie.at/de/ki-sprechstunde', label: 'Zur kostenlosen KI-Sprechstunde', external: true };

const STAGES: Record<Stage, StageInfo> = {
  1: { name: 'KI-Neuling', text: 'Bei euch steht KI noch ganz am Anfang. Das ist kein Problem, sondern ein guter Startpunkt. Wichtig ist jetzt, dass alle die Grundlagen kennen: was KI kann, wo sie Fehler macht und was man nicht eingeben darf.', link: SPRECHSTUNDE },
  2: { name: 'Anwender', text: 'Einzelne nutzen KI schon, aber jeder macht es auf seine Art. Jetzt lohnt es sich, gemeinsame Regeln festzulegen: Welche Programme sind erlaubt, welche Daten bleiben draußen? So wird aus Ausprobieren sichere Arbeit.', link: SPRECHSTUNDE },
  3: { name: 'Fortgeschritten', text: 'KI gehört bei euch schon zum Alltag, und es gibt erste Regeln. Der nächste Schritt ist ein klarer Plan: Wo bringt KI wirklich etwas, wer ist verantwortlich, und wie zieht das ganze Team mit?', link: SPRECHSTUNDE },
  4: { name: 'KI-Experte', text: 'Ihr setzt KI geplant und mit Regeln ein. Jetzt geht es ums Dranbleiben: Programme, Gesetze und Möglichkeiten ändern sich laufend. Wer regelmäßig hinschaut, erkennt früh, was für euch wichtig wird.', link: NEWS },
  5: { name: 'KI-Stratege', text: 'KI ist bei euch Teil der Strategie, mit Verantwortung, Regeln und einem Team, das mitzieht. Bleib neugierig und prüfe regelmäßig, ob eure Regeln noch zu den neuen Programmen passen.', link: NEWS },
};

const stageFor = (percent: number): Stage => {
  if (percent >= 85) return 5;
  if (percent >= 65) return 4;
  if (percent >= 45) return 3;
  if (percent >= 25) return 2;
  return 1;
};

const ResultsView: React.FC<ResultsViewProps> = ({ answers, maxPoints, onRetry }) => {
  const points = answers.reduce((sum, a) => sum + a.points, 0);
  const percent = maxPoints > 0 ? (points / maxPoints) * 100 : 0;
  const stage = stageFor(percent);
  const info = STAGES[stage];
  // Feine Anzeige auf einer 10er-Skala (Dave 27.11.), Texte bleiben bei 5 Stufen
  const score10 = Math.round((percent / 10) * 10) / 10;
  const score10Text = score10.toLocaleString('de-AT', { maximumFractionDigits: 1 });
  const filled = Math.round(score10);

  useEffect(() => {
    // Zählt, welche Stufe erreicht wurde (Umami, ohne Cookies)
    (window as any).umami?.track?.(`KI-Check Stufe ${stage}`);
  }, [stage]);

  return (
    <div className="quiz-result">
      <div className="quiz-panel quiz-result-panel">
        <div className="quiz-result-summary">
          <p className="quiz-kicker">Dein Ergebnis</p>
          <h2 className="quiz-result-title">{info.name}</h2>
          <p className="quiz-result-value">Dein Wert: {score10Text} von 10</p>
          <div className="quiz-meter" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
              <span key={n} className={n <= filled ? 'quiz-meter-filled' : undefined} />
            ))}
          </div>
        </div>
        <div className="quiz-result-body">
          <p>{info.text}</p>
          <a
            href={info.link.href}
            {...(info.link.external ? { target: '_blank', rel: 'noopener' } : {})}
            data-umami-event={`KI-Check weiter Stufe ${stage}`}
            className="editorial-button editorial-button-primary"
          >
            {info.link.label} <span aria-hidden="true">{info.link.external ? '↗' : '→'}</span>
          </a>
        </div>
      </div>
      <div className="quiz-result-links">
        <button onClick={onRetry} className="quiz-result-link">Check nochmal machen</button>
        <a href="/" className="quiz-result-link">Zur Startseite</a>
      </div>
    </div>
  );
};

export default ResultsView;
