export const topics = {
  start: { label: 'KI im Alltag einsetzen', lesson: 'Bevor Sie anfangen', path: '1-1-bevor-sie-anfangen-zwei-regeln' },
  prompt: { label: 'Gute Anfragen formulieren', lesson: 'Der KI genau sagen, was man braucht', path: '2-2-so-sagen-sie-der-ki-genau-was' },
  privacy: { label: 'Daten schützen', lesson: 'Die Daten-Ampel', path: '3-4-was-gebe-ich-ein-die-daten-ampel' },
  verify: { label: 'Antworten prüfen', lesson: 'Wichtiges prüfen', path: '3-2-merksatz-wichtiges-pruefen' },
  fraud: { label: 'Betrug erkennen', lesson: 'Die Rückruf-Regel', path: '4-2-merksatz-die-rueckruf-regel' },
} as const;

export const levels = ['Fragen für KI-Einsteiger', 'Fragen für Nutzer mit KI-Grundkenntnissen', 'Fragen für erfahrene KI-Anwender'] as const;
export type Topic = keyof typeof topics;

type Question = {
  topic: Topic;
  level: (typeof levels)[number];
  prompt: string;
  options: readonly [string, string, string];
  correct: 0 | 1 | 2;
  feedback: string;
};

export const questions: readonly Question[] = [
  {
    topic: 'start', level: levels[0],
    prompt: 'Du willst eine Einladung schreiben. Wofür eignet sich KI hier?',
    options: [
      'Für einen Entwurf, den du prüfst und selbst verschickst.',
      'Um ohne Rückfrage Termine mit deinen Gästen zu vereinbaren.',
      'Um herauszufinden, wer aus deiner Kontaktliste Zeit hat.',
    ],
    correct: 0,
    feedback: 'KI kann eine Formulierung vorschlagen. Du kontrollierst Datum und Ort und entscheidest, was du verschickst.',
  },
  {
    topic: 'privacy', level: levels[0],
    prompt: 'Du willst eine Kundenmail mit einem öffentlichen KI-Chat umformulieren. Im Text stehen Name und Auftragsnummer. Was gibst du ein?',
    options: [
      'Die ganze Mail, wenn du den Chat danach löschst.',
      'Die Mail mit Auftragsnummer, solange du den Namen abkürzt.',
      'Nur die nötigen Informationen, mit Platzhaltern für Name und Auftragsnummer.',
    ],
    correct: 2,
    feedback: 'Entferne alle Angaben, über die sich Personen oder Vorgänge identifizieren lassen. Für den Entwurf reichen meist Platzhalter.',
  },
  {
    topic: 'prompt', level: levels[0],
    prompt: 'Du brauchst eine kurze Erklärung über KI für jemanden ohne Vorkenntnisse. Was fragst du?',
    options: [
      'Erklär mir alles über KI.',
      'Erklär KI in drei einfachen Sätzen und gib ein Beispiel aus dem Alltag.',
      'Erklär KI möglichst vollständig und fachlich.',
    ],
    correct: 1,
    feedback: 'Sag, für wen die Erklärung ist und was du brauchst. Hier helfen die Vorgaben zu Länge, Sprache und Beispiel.',
  },
  {
    topic: 'verify', level: levels[0],
    prompt: 'Die KI nennt dir die Öffnungszeiten des Gemeindeamts für morgen. Was machst du vor der Fahrt?',
    options: [
      'Auf die Antwort vertrauen, wenn sie auch die Adresse richtig nennt.',
      'Dieselbe KI noch einmal fragen und bei gleicher Antwort losfahren.',
      'Auf der Website der Gemeinde nachsehen oder dort anrufen.',
    ],
    correct: 2,
    feedback: 'Öffnungszeiten können sich ändern. Prüfe sie direkt bei der Gemeinde, besonders vor Feiertagen.',
  },
  {
    topic: 'fraud', level: levels[0],
    prompt: 'Du bekommst eine Sprachnachricht, die wie ein Familienmitglied klingt. Es bittet dringend um Geld. Was tust du zuerst?',
    options: [
      'Über die Nummer anrufen, die du schon vorher für diese Person gespeichert hattest.',
      'In derselben Unterhaltung fragen, wohin das Geld gehen soll.',
      'Das Geld schicken, wenn die Stimme vertraut klingt.',
    ],
    correct: 0,
    feedback: 'Eine vertraute Stimme lässt sich nachahmen. Über einen unabhängigen Rückruf klärst du, ob die Bitte wirklich von der Person kommt.',
  },
  {
    topic: 'prompt', level: levels[1],
    prompt: 'Ein erster KI-Entwurf ist inhaltlich gut, klingt aber zu förmlich. Wie besserst du gezielt nach?',
    options: [
      'Den gesamten Auftrag ohne weitere Hinweise wiederholen.',
      'Die Fakten beibehalten lassen und einen freundlichen, direkten Ton vorgeben.',
      'Die KI bitten, deutlich mehr Fachbegriffe zu verwenden.',
    ],
    correct: 1,
    feedback: 'Sag, was du behalten willst und was sich ändern soll. So muss die KI bei der Überarbeitung weniger raten.',
  },
  {
    topic: 'verify', level: levels[1],
    prompt: 'Eine KI nennt eine Studie als Beleg. Ein Treffer im Web zeigt denselben Titel. Was prüfst du noch?',
    options: [
      'Nur prüfen, ob die Autorin auf mehreren Websites genannt wird.',
      'Die Originalstudie öffnen und prüfen, ob sie die konkrete Aussage stützt.',
      'Der Aussage vertrauen, sobald es die Studie wirklich gibt.',
    ],
    correct: 1,
    feedback: 'Eine echte Quelle kann falsch wiedergegeben sein. Prüfe die relevante Passage und den Zusammenhang.',
  },
  {
    topic: 'privacy', level: levels[1],
    prompt: 'Du willst mit KI eine Pflanze bestimmen. Auf dem Foto sieht man auch ein Kind und ein Namensschild. Was ist sinnvoll?',
    options: [
      'Das ganze Foto hochladen und die KI bitten, das Kind zu ignorieren.',
      'Das ganze Bild hochladen und den Dateinamen vorher ändern.',
      'Nur das Blatt neu fotografieren oder das Bild vor dem Upload darauf zuschneiden.',
    ],
    correct: 2,
    feedback: 'Für die Bestimmung reicht die Pflanze. Mit einem Ausschnitt oder einem neuen Foto bleiben Gesicht und Name vom Upload ausgeschlossen.',
  },
  {
    topic: 'start', level: levels[1],
    prompt: 'Du möchtest ein langes Protokoll zusammenfassen. Das Dokument darfst du mit dem gewählten Tool bearbeiten. Welches Ergebnis hilft bei der Weiterarbeit?',
    options: [
      'Beschlüsse, offene Punkte und Aufgaben getrennt. Unklarheiten sollen markiert werden.',
      'Eine freie Zusammenfassung, die fehlende Entscheidungen ergänzt.',
      'Eine möglichst kurze Zusammenfassung, auch wenn Aufgaben fehlen.',
    ],
    correct: 0,
    feedback: 'Die passende Struktur spart Nacharbeit. Kontrolliere Beschlüsse und Aufgaben am Original, bevor du die Zusammenfassung teilst.',
  },
  {
    topic: 'fraud', level: levels[1],
    prompt: 'Ein Video zeigt eine bekannte Moderatorin, die im Namen eines Vereins um Spenden bittet. Was hilft dir am meisten bei der Prüfung?',
    options: [
      'Den Verein über seine selbst aufgerufene Website oder bekannte Nummer kontaktieren.',
      'Die Kommentare nach positiven Erfahrungsberichten durchsuchen.',
      'Auf saubere Lippenbewegungen und ein scharfes Gesicht achten.',
    ],
    correct: 0,
    feedback: 'Ein überzeugendes Video kann manipuliert sein. Über einen unabhängig gefundenen Kontakt kannst du die Aktion prüfen.',
  },
  {
    topic: 'verify', level: levels[2],
    prompt: 'Die KI nennt zwei verschiedene Fristen für einen Förderantrag. Ein Blog und ein amtliches Merkblatt widersprechen einander. Was prüfst du?',
    options: [
      'Welche Frist am häufigsten genannt wird.',
      'Welche Quelle bei der Onlinesuche zuerst erscheint.',
      'Das aktuelle Dokument der zuständigen Stelle und ob es für deinen Antrag gilt.',
    ],
    correct: 2,
    feedback: 'Auch ein amtliches Merkblatt kann für ein anderes Jahr, Programm oder Gebiet gelten. Prüfe Stand und Geltungsbereich.',
  },
  {
    topic: 'privacy', level: levels[2],
    prompt: 'In einer kleinen Umfrage ersetzt du Namen durch Nummern. Rolle, Ort und ein seltenes Ereignis bleiben sichtbar. Darfst du die Antworten als anonym behandeln?',
    options: [
      'Ja, solange die Nummern für Außenstehende zufällig aussehen.',
      'Erst prüfen, ob die Kombination Rückschlüsse erlaubt. Im Zweifel Merkmale weglassen oder die Daten als personenbezogen behandeln.',
      'Ja, wenn das seltene Ereignis öffentlich erwähnt wurde.',
    ],
    correct: 1,
    feedback: 'Auch Merkmale ohne Namen können zusammen auf eine Person hinweisen. Ersetzte Namen allein machen Daten noch nicht anonym.',
  },
  {
    topic: 'prompt', level: levels[2],
    prompt: 'Eine KI soll drei Angebote aus bereitgestellten Unterlagen vergleichen. Welche Anweisung macht das Ergebnis leichter prüfbar?',
    options: [
      'Nur die Unterlagen verwenden, je Kriterium die Fundstelle nennen und fehlende Angaben offen markieren.',
      'Einen klaren Sieger nennen und fehlende Angaben aus typischen Erfahrungswerten ergänzen.',
      'Die Angebote nach dem Gesamteindruck ordnen und die Begründung möglichst knapp halten.',
    ],
    correct: 0,
    feedback: 'Fundstellen und sichtbare Lücken machen den Vergleich nachvollziehbar. Wichtige Angaben prüfst du anschließend am Original.',
  },
  {
    topic: 'fraud', level: levels[2],
    prompt: 'Du vertrittst die Buchhaltung. Die Stimme klingt wie dein Chef und bittet um eine dringende Überweisung. Was tust du?',
    options: [
      'Die angezeigte Nummer zurückrufen und bei derselben Stimme freigeben.',
      'Eine kurze Bestätigung im selben Chat verlangen und danach überweisen.',
      'Die Zahlung anhalten, den Chef über die bekannte Nummer erreichen und die üblichen Freigaben einhalten.',
    ],
    correct: 2,
    feedback: 'Halte die Zahlung an. Nutze für die Bestätigung einen unabhängigen Kontaktweg und bleib beim vereinbarten Freigabeprozess.',
  },
  {
    topic: 'start', level: levels[2],
    prompt: 'Du nutzt KI für einen Wochenplan. Der Vorschlag ist sinnvoll, setzt aber voraus, dass eine andere Person für dich einspringt. Was machst du?',
    options: [
      'Den Plan übernehmen, damit die KI beim nächsten Mal aus der Umsetzung lernt.',
      'Die Annahme mit der Person klären, Alternativen abwägen und den Plan selbst freigeben.',
      'Die betreffende Person erst nach dem Versand des Plans informieren.',
    ],
    correct: 1,
    feedback: 'KI kann Optionen vorbereiten. Du prüfst die Annahmen und trägst die Verantwortung für Absprachen und Entscheidungen.',
  },
];
