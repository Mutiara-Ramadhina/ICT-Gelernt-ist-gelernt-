const CASES = [
  {
    id: "akte-01",
    code: "AKTE #01",
    person: "Moritz Ambach",
    activityLabel: "Chinesisch lernen",
    summary:
      "Moritz Ambach war vor fünf Jahren beruflich in China und lernt seitdem Chinesisch. Nach einem Computerprogramm besucht er inzwischen seinen zehnten Kurs – es macht Spaß, aber Aussprache und Schrift brauchen viel Übung.",
    svg: `
      <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="220" fill="#1e3a2f"/>
        <rect x="20" y="20" width="280" height="145" rx="8" fill="#14532d" stroke="#a16207" stroke-width="8"/>
        <text x="160" y="82" text-anchor="middle" fill="#fef9c3" font-size="34" font-weight="bold">你好吗?</text>
        <text x="160" y="118" text-anchor="middle" fill="#fde047" font-size="18" font-family="monospace">nǐ hǎo ma</text>
        <circle cx="245" cy="155" r="24" fill="#fed7aa"/>
        <rect x="215" y="179" width="60" height="41" rx="14" fill="#3b82f6"/>
      </svg>
    `,
    steps: [
      {
        category: "Was?",
        question:
          "Ein geheimnisvoller Hinweis: Man sieht einen Mann an einer Tafel. Er schreibt „你好吗? / nǐ hǎo ma“ auf die Tafel. Was lernt oder übt er dort?",
        hint: "Achte auf die Zeichen auf der Tafel – es ist eine asiatische Sprache.",
        note: "Was: Lernt Chinesisch und übt Schriftzeichen (你好吗?).",
        explanation: "Richtig! Die Zeichen „你好吗? / nǐ hǎo ma“ sind chinesische Schriftzeichen.",
        options: [
          { text: "Er lernt Chinesisch und übt die Schriftzeichen.", correct: true },
          { text: "Er lernt Chinesisch und schreibt deutsche Wörter.", correct: false },
          { text: "Er lernt Chinesisch und korrigiert alte Fotos.", correct: false }
        ]
      },
      {
        category: "Wie?",
        question:
          "Zuerst hat er allein mit einem Computerprogramm gelernt. Das war nichts für ihn. Wie lernt er jetzt?",
        hint: "Er lernt nicht mehr allein vor dem Computer, sondern zusammen mit einem Lehrer und anderen Leuten.",
        note: "Wie: Besucht Kurse (inzwischen schon den zehnten Kurs).",
        explanation: "Genau! Er macht jetzt Kurse – inzwischen sogar schon den zehnten Kurs.",
        options: [
          { text: "Er macht jetzt Kurse – inzwischen schon den zehnten Kurs.", correct: true },
          { text: "Er macht jetzt Kurse – mit Videos von Lieblingsbands.", correct: false },
          { text: "Er macht jetzt Kurse – nur mit seiner Frau zu Hause.", correct: false }
        ]
      },
      {
        category: "Warum?",
        question:
          "Vor fünf Jahren war er beruflich in China. Ergänze den Satz: „Er wollte unbedingt Chinesisch lernen, weil ...“",
        hint: "In einem „weil“-Nebensatz steht das konjugierte Verb (hat) ganz am Ende.",
        note: "Warum: Weil ihn China beruflich so fasziniert hat.",
        explanation: "Perfekt! Nach „weil“ steht das Verb „hat“ am Satzende: „... weil ihn das Land so fasziniert hat.“",
        options: [
          { text: "... ihn das Land so fasziniert hat.", correct: true },
          { text: "... das Land ihn so hat fasziniert.", correct: false },
          { text: "... fasziniert ihn das Land so hat.", correct: false }
        ]
      },
      {
        category: "Einfach oder schwierig?",
        question: "Wie findet diese Person das Lernen von Chinesisch?",
        hint: "Es macht ihm Spaß, aber zwei Dinge sind besonders schwierig.",
        note: "Schwierigkeit: Macht Spaß, aber Aussprache und Schrift sind nicht leicht.",
        explanation: "Richtig! Es macht Spaß, aber besonders Aussprache und Schrift sind nicht leicht.",
        options: [
          {
            text: "Es macht Spaß, aber es ist nicht leicht – besonders die Aussprache und die Schrift.",
            correct: true
          },
          { text: "Es ist total leicht und man braucht gar keine Übung.", correct: false },
          { text: "Es ist nur am Anfang schwer, aber die Schrift ist ganz leicht.", correct: false }
        ]
      },
      {
        category: "Wer ist die Person?",
        question: "Jetzt ist der Hinweis komplett: Wer ist diese Person?",
        hint: "Er steht vor einer Tafel mit chinesischen Schriftzeichen.",
        note: "Identität: Moritz Ambach",
        explanation: "Fall gelöst! Das ist Moritz Ambach.",
        options: [
          { text: "Moritz Ambach", correct: true },
          { text: "Finn Steger", correct: false },
          { text: "Karl Eberl", correct: false }
        ]
      }
    ]
  },
  {
    id: "akte-02",
    code: "AKTE #02",
    person: "Finn Steger",
    activityLabel: "Schwimmen",
    summary:
      "Finn Steger hat zuerst mit seinem Papa geübt, aber erst mit Ulli (Claras Mama) und seiner Freundin Clara hatte er Spaß im Wasser. Jetzt findet er Schwimmen total leicht und schwimmt super schnell.",
    svg: `
      <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="220" fill="#0284c7"/>
        <path d="M0 135 Q40 120 80 135 T160 135 T240 135 T320 135 L320 220 L0 220 Z" fill="#0369a1"/>
        <circle cx="155" cy="105" r="28" fill="#fed7aa"/>
        <rect x="132" y="96" width="20" height="12" rx="4" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>
        <rect x="158" y="96" width="20" height="12" rx="4" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>
        <path d="M20 175 Q60 160 100 175 T180 175 T260 175 T320 175" fill="none" stroke="#bae6fd" stroke-width="5"/>
      </svg>
    `,
    steps: [
      {
        category: "Was?",
        question:
          "Ein Hinweis aus dem Wasser: Man sieht ein Kind im Wasser mit einer Schwimmbrille. Was macht diese Person?",
        hint: "Man braucht dafür Wasser und eine Schwimmbrille.",
        note: "Was: Schwimmt und kann jetzt gut schwimmen.",
        explanation: "Richtig! Die Person schwimmt und kann jetzt super schnell schwimmen.",
        options: [
          { text: "Sie schwimmt und kann jetzt gut schwimmen.", correct: true },
          { text: "Sie gärtnert und pflegt Gemüse im Garten.", correct: false },
          { text: "Sie spielt Gitarre und lernt Lieder.", correct: false }
        ]
      },
      {
        category: "Wie?",
        question:
          "Zuerst hat sie es mit Papa probiert, aber das hat keinen Spaß gemacht. Wie hat sie es dann gelernt?",
        hint: "Eine Freundin namens Clara und ihre Mutter haben geholfen.",
        note: "Wie: Ulli (Claras Mama) hat es gezeigt und er hat es wie Clara gemacht.",
        explanation: "Genau! Ulli hat es gezeigt und das Kind hat es einfach so wie Clara gemacht.",
        options: [
          { text: "Ulli, die Mama von Clara, hat es gezeigt und sie hat es wie Clara gemacht.", correct: true },
          { text: "Sie hat es allein mit einem Computerprogramm gelernt.", correct: false },
          { text: "Sie hat es in einem Kurs für alte Fotos gelernt.", correct: false }
        ]
      },
      {
        category: "Warum?",
        question: "Ergänze den Satz: „Sie wollte so gut schwimmen wie Clara, weil ...“",
        hint: "Achte auf die richtige Wortstellung nach „weil“: Subjekt + Angaben + Verben am Ende.",
        note: "Warum: Weil Clara auch immer ins Wasser springt und gut schwimmt.",
        explanation: "Super! Die richtige Wortstellung nach „weil“ lautet: „... weil Clara auch immer ins Wasser springt und gut schwimmt.“",
        options: [
          { text: "... Clara auch immer ins Wasser springt und gut schwimmt.", correct: true },
          { text: "... immer ins Wasser Clara springt und gut schwimmt.", correct: false },
          { text: "... Clara ins Wasser auch immer springt und schwimmt gut.", correct: false }
        ]
      },
      {
        category: "Einfach oder schwierig?",
        question: "Am Anfang hatte sie ein bisschen Angst. Wie findet sie Schwimmen jetzt?",
        hint: "Jetzt hat das Kind keine Angst mehr und kann es echt gut.",
        note: "Schwierigkeit: Jetzt total leicht.",
        explanation: "Richtig! Jetzt ist es total leicht und das Kind kann es echt gut.",
        options: [
          { text: "Es ist total leicht und sie kann es jetzt echt gut.", correct: true },
          { text: "Es ist immer noch sehr schwer und sie hat Angst.", correct: false },
          { text: "Es ist nicht leicht, weil sie die Schrift nicht kennt.", correct: false }
        ]
      },
      {
        category: "Wer ist die Person?",
        question: "Wer ist auf diesem Foto?",
        hint: "Es ist der Junge im Schwimmbad.",
        note: "Identität: Finn Steger",
        explanation: "Fall gelöst! Das ist Finn Steger.",
        options: [
          { text: "Finn Steger", correct: true },
          { text: "Miriam Polat", correct: false },
          { text: "Vera Stojka", correct: false }
        ]
      }
    ]
  },
  {
    id: "akte-03",
    code: "AKTE #03",
    person: "Miriam Polat",
    activityLabel: "Gartenarbeit",
    summary:
      "Miriam Polat hat einen Teil in einem Gemeinschaftsgarten („Gartenfreunde“). Im ersten Jahr ging noch viel kaputt, aber durch Bücher und Tipps von den anderen sieht ihr Gartenteil jetzt ziemlich gut aus.",
    svg: `
      <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="220" fill="#86efac"/>
        <rect y="145" width="320" height="75" fill="#713f12"/>
        <path d="M90 145 C90 105 60 95 60 125 C60 140 80 145 90 145 Z" fill="#16a34a"/>
        <path d="M90 145 C90 105 120 95 120 125 C120 140 100 145 90 145 Z" fill="#15803d"/>
        <polygon points="210,145 225,195 195,195" fill="#f97316"/>
        <path d="M210 145 C200 120 185 120 195 140 Z" fill="#16a34a"/>
        <path d="M210 145 C220 120 235 120 225 140 Z" fill="#15803d"/>
        <circle cx="270" cy="45" r="22" fill="#facc15"/>
      </svg>
    `,
    steps: [
      {
        category: "Was?",
        question:
          "Ein Hinweis draußen im Grünen: Eine Frau arbeitet mit Pflanzen und Gemüse. Was macht sie?",
        hint: "Sie arbeitet draußen in einem Gemeinschaftsgarten.",
        note: "Was: Pflanzt und pflegt Blumen und Gemüse im Garten.",
        explanation: "Richtig! Sie pflanzt und pflegt Blumen und Gemüse in einem Gemeinschaftsgarten.",
        options: [
          { text: "Sie pflanzt und pflegt Blumen und Gemüse in einem Garten.", correct: true },
          { text: "Sie schwimmt schnell mit einer Schwimmbrille.", correct: false },
          { text: "Sie lernt chinesische Schriftzeichen in einem Kurs.", correct: false }
        ]
      },
      {
        category: "Wie?",
        question:
          "Im ersten Jahr ist viel kaputt gegangen. Wie hat sie dann gelernt, es besser zu machen?",
        hint: "Sie hat sich informiert und andere Mitglieder im Garten um Rat gefragt.",
        note: "Wie: Viel in Büchern gelesen und andere gefragt.",
        explanation: "Genau! Sie hat viel in Büchern gelesen und immer wieder die anderen gefragt.",
        options: [
          { text: "Sie hat viel in Büchern gelesen und immer wieder die anderen gefragt.", correct: true },
          { text: "Sie hat nur mit einer Kamera Fotos bearbeitet.", correct: false },
          { text: "Sie hat den zehnten Sprachkurs besucht.", correct: false }
        ]
      },
      {
        category: "Warum?",
        question: "Ergänze den Satz: „Sie hat einen Platz im Gemeinschaftsgarten, weil ...“",
        hint: "Im „weil“-Satz stehen die Verben „haben wollte“ ganz am Ende.",
        note: "Warum: Weil sie schon immer einen Garten haben wollte.",
        explanation: "Richtig! Die korrekte Verbstellung am Ende lautet: „... weil sie schon immer einen Garten haben wollte.“",
        options: [
          { text: "... sie schon immer einen Garten haben wollte.", correct: true },
          { text: "... einen Garten sie schon immer wollte haben.", correct: false },
          { text: "... wollte sie schon immer einen Garten haben.", correct: false }
        ]
      },
      {
        category: "Einfach oder schwierig?",
        question: "Zuerst dachte sie, es ist ganz leicht. Wie ist es im ersten Jahr und jetzt?",
        hint: "Am Anfang gab es Probleme, aber im zweiten Jahr wurde es besser.",
        note: "Schwierigkeit: Erst ging viel kaputt, jetzt sieht es ziemlich gut aus.",
        explanation: "Genau! Im ersten Jahr ging viel kaputt, aber jetzt sieht ihr Gartenteil ziemlich gut aus.",
        options: [
          { text: "Im ersten Jahr ging viel kaputt, aber jetzt sieht ihr Gartenteil ziemlich gut aus.", correct: true },
          { text: "Es war immer ganz leicht und nichts ist kaputt gegangen.", correct: false },
          { text: "Es ist für sie immer noch unmöglich und viel zu schwer.", correct: false }
        ]
      },
      {
        category: "Wer ist die Person?",
        question: "Wer ist diese Person?",
        hint: "Sie hält frisches Gemüse im Garten.",
        note: "Identität: Miriam Polat",
        explanation: "Fall gelöst! Das ist Miriam Polat.",
        options: [
          { text: "Miriam Polat", correct: true },
          { text: "Moritz Ambach", correct: false },
          { text: "Karl Eberl", correct: false }
        ]
      }
    ]
  },
  {
    id: "akte-04",
    code: "AKTE #04",
    person: "Vera (Vera0815)",
    activityLabel: "Gitarre spielen",
    summary:
      "Vera hat sich eine gebrauchte Gitarre gekauft und mit Videos aus dem Internet angefangen. Obwohl man viel Disziplin braucht, spielt sie jetzt manchmal zusammen mit einem Freund.",
    svg: `
      <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="220" fill="#451a03"/>
        <circle cx="120" cy="135" r="46" fill="#d97706"/>
        <circle cx="165" cy="110" r="34" fill="#f59e0b"/>
        <circle cx="142" cy="122" r="14" fill="#292524"/>
        <rect x="188" y="65" width="95" height="12" rx="4" transform="rotate(-30 188 65)" fill="#78350f"/>
        <text x="55" y="65" fill="#fde68a" font-size="28">♪ ♫</text>
      </svg>
    `,
    steps: [
      {
        category: "Was?",
        question: "Ein Hinweis mit Musik: Eine Person spielt ein Instrument und übt Lieder. Was lernt sie?",
        hint: "Es ist ein Saiteninstrument.",
        note: "Was: Lernt Gitarre spielen.",
        explanation: "Richtig! Sie lernt Gitarre spielen.",
        options: [
          { text: "Sie lernt Gitarre spielen.", correct: true },
          { text: "Sie lernt schwimmen im Garten.", correct: false },
          { text: "Sie lernt Fotos am Computer bearbeiten.", correct: false }
        ]
      },
      {
        category: "Wie?",
        question: "Wie hat sie mit dem Gitarrespielen angefangen und geübt?",
        hint: "Sie hat zuerst allein online gelernt und spielt jetzt auch mit jemandem zusammen.",
        note: "Wie: Gebrauchtes Instrument, Videos im Internet & mit einem Freund.",
        explanation: "Genau! Sie hat ein gebrauchtes Instrument gekauft, Videos im Internet genutzt und spielt manchmal mit einem Freund.",
        options: [
          { text: "Mit einem gebrauchten Instrument, Videos im Internet und manchmal mit einem Freund.", correct: true },
          { text: "Nur mit einem Buch über Gartenarbeit.", correct: false },
          { text: "Nur in einem Sprachkurs für Chinesisch.", correct: false }
        ]
      },
      {
        category: "Warum?",
        question: "Ergänze den Satz: „Sie hat Gitarre spielen gelernt, weil ...“",
        hint: "Im „weil“-Nebensatz steht „spielen wollte“ am Ende.",
        note: "Warum: Weil sie Lieder von ihren Lieblingsbands spielen wollte.",
        explanation: "Perfekt! „... weil sie Lieder von ihren Lieblingsbands spielen wollte.“",
        options: [
          { text: "... sie Lieder von ihren Lieblingsbands spielen wollte.", correct: true },
          { text: "... Lieder von ihren Lieblingsbands sie wollte spielen.", correct: false },
          { text: "... wollte sie Lieder von ihren Lieblingsbands spielen.", correct: false }
        ]
      },
      {
        category: "Einfach oder schwierig?",
        question: "Wie beschreibt sie das Gitarrelernen?",
        hint: "Wenn man allein lernt, muss man regelmäßig üben.",
        note: "Schwierigkeit: Nicht so einfach; man braucht viel Disziplin.",
        explanation: "Richtig! Gitarre ist nicht so einfach; man braucht viel Disziplin und muss üben.",
        options: [
          { text: "Gitarre ist nicht so einfach; man braucht viel Disziplin und muss üben.", correct: true },
          { text: "Gitarre ist ganz ohne Übung sofort leicht.", correct: false },
          { text: "Gitarre ist nur wegen der Schriftzeichen schwer.", correct: false }
        ]
      },
      {
        category: "Wer ist die Person?",
        question: "Wer ist das?",
        hint: "Im Forum heißt sie Vera0815.",
        note: "Identität: Vera (Vera0815)",
        explanation: "Fall gelöst! Das ist Vera (Vera0815).",
        options: [
          { text: "Vera (Vera0815)", correct: true },
          { text: "Miriam Polat", correct: false },
          { text: "Finn Steger", correct: false }
        ]
      }
    ]
  },
  {
    id: "akte-05",
    code: "AKTE #05",
    person: "Karl Eberl",
    activityLabel: "Fotos bearbeiten",
    summary:
      "Karl Eberl (65) fotografiert schon immer gern und hat als Pensionär endlich Zeit, in einem Kurs zu lernen, wie man alte Fotos am Computer bearbeitet. Dank der Kursleiterin findet er es gar nicht so schwer.",
    svg: `
      <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="220" fill="#1e293b"/>
        <rect x="65" y="65" width="190" height="115" rx="16" fill="#475569" stroke="#cbd5e1" stroke-width="4"/>
        <rect x="125" y="47" width="70" height="22" rx="6" fill="#64748b"/>
        <circle cx="160" cy="122" r="38" fill="#0f172a" stroke="#38bdf8" stroke-width="6"/>
        <circle cx="160" cy="122" r="18" fill="#0284c7"/>
        <circle cx="228" cy="84" r="7" fill="#f59e0b"/>
      </svg>
    `,
    steps: [
      {
        category: "Was?",
        question:
          "Ein Hinweis mit Kamera und alten Bildern: Ein Mann hat viele Fotos. Was möchte er lernen?",
        hint: "Es hat mit Bildern und dem Computer zu tun.",
        note: "Was: Möchte lernen, wie man Fotos bearbeitet.",
        explanation: "Richtig! Er möchte lernen, wie man Fotos bearbeitet.",
        options: [
          { text: "Er möchte lernen, wie man Fotos bearbeitet.", correct: true },
          { text: "Er möchte lernen, wie man schwimmt.", correct: false },
          { text: "Er möchte lernen, wie man im Garten pflanzt.", correct: false }
        ]
      },
      {
        category: "Wie?",
        question: "Wie lernt er das Bearbeiten von Fotos?",
        hint: "Eine Kursleiterin gibt Aufgaben und hilft.",
        note: "Wie: In einem Kurs mit einer Kursleiterin.",
        explanation: "Genau! Er lernt in einem Kurs mit einer Kursleiterin, die Aufgaben gibt und hilft.",
        options: [
          { text: "In einem Kurs mit einer Kursleiterin, die Aufgaben gibt und hilft.", correct: true },
          { text: "Nur allein mit einer Schwimmbrille.", correct: false },
          { text: "Nur durch Gartenarbeit im Gemeinschaftsgarten.", correct: false }
        ]
      },
      {
        category: "Warum?",
        question: "Ergänze den Satz: „Jetzt will er lernen, wie man Fotos bearbeitet, weil ...“",
        hint: "Er arbeitet nicht mehr im Beruf und hat jetzt Zeit.",
        note: "Warum: Weil er pensioniert ist und jetzt endlich Zeit hat.",
        explanation: "Richtig! Nach „weil“ stehen „ist“ und „hat“ am Ende: „... weil er pensioniert ist und jetzt endlich Zeit hat.“",
        options: [
          { text: "... er pensioniert ist und jetzt endlich Zeit hat.", correct: true },
          { text: "... pensioniert er ist und jetzt hat endlich Zeit.", correct: false },
          { text: "... hat er jetzt endlich Zeit und pensioniert ist.", correct: false }
        ]
      },
      {
        category: "Einfach oder schwierig?",
        question: "Das Bearbeiten von Fotos ist neu für ihn. Wie findet er es?",
        hint: "Es ist leichter, als er vielleicht gedacht hat.",
        note: "Schwierigkeit: Eigentlich gar nicht so schwer.",
        explanation: "Genau! Eigentlich ist es gar nicht so schwer.",
        options: [
          { text: "Eigentlich ist es gar nicht so schwer.", correct: true },
          { text: "Es ist viel zu schwer und er gibt sofort auf.", correct: false },
          { text: "Es ist genauso wie schwimmen im Wasser.", correct: false }
        ]
      },
      {
        category: "Wer ist die Person?",
        question: "Wer ist dieser Mann (65)?",
        hint: "Er hat eine Kamera und viele alte Fotos.",
        note: "Identität: Karl Eberl",
        explanation: "Fall gelöst! Das ist Karl Eberl.",
        options: [
          { text: "Karl Eberl", correct: true },
          { text: "Moritz Ambach", correct: false },
          { text: "Finn Steger", correct: false }
        ]
      }
    ]
  }
];

const state = {
  currentCaseIndex: 0,
  totalAttempts: 0,
  correctAttempts: 0,
  progress: CASES.map(() => ({
    currentStep: 0,
    solvedSteps: [],
    completed: false,
    shuffledOptions: {}
  }))
};

const el = {
  caseTabs: document.getElementById("case-tabs"),
  solvedCount: document.getElementById("solved-count"),
  accuracyRate: document.getElementById("accuracy-rate"),
  progressPercent: document.getElementById("progress-percent"),
  progressFill: document.getElementById("progress-fill"),
  photoVisual: document.getElementById("photo-visual"),
  secretStamp: document.getElementById("secret-stamp"),
  unlockedStamp: document.getElementById("unlocked-stamp"),
  caseCode: document.getElementById("case-code"),
  suspectName: document.getElementById("suspect-name"),
  clueLog: document.getElementById("clue-log"),
  stepTracker: document.getElementById("step-tracker"),
  questionSheet: document.getElementById("question-sheet"),
  stepBadge: document.getElementById("step-badge"),
  btnHint: document.getElementById("btn-hint"),
  questionText: document.getElementById("question-text"),
  hintBox: document.getElementById("hint-box"),
  optionsContainer: document.getElementById("options-container"),
  feedbackBox: document.getElementById("feedback-box"),
  btnNext: document.getElementById("btn-next"),
  caseSummary: document.getElementById("case-summary"),
  summaryTitle: document.getElementById("summary-title"),
  summaryStory: document.getElementById("summary-story"),
  btnNextCase: document.getElementById("btn-next-case"),
  btnReport: document.getElementById("btn-report"),
  reportModal: document.getElementById("report-modal"),
  reportList: document.getElementById("report-list"),
  btnCloseModal: document.getElementById("btn-close-modal"),
  btnCloseModal2: document.getElementById("btn-close-modal-2"),
  btnReset: document.getElementById("btn-reset")
};

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getShuffledOptions(caseIdx, stepIdx) {
  const caseProg = state.progress[caseIdx];
  if (!caseProg.shuffledOptions[stepIdx]) {
    caseProg.shuffledOptions[stepIdx] = shuffleArray(CASES[caseIdx].steps[stepIdx].options);
  }
  return caseProg.shuffledOptions[stepIdx];
}

function updateHUD() {
  const solvedCases = state.progress.filter((p) => p.completed).length;
  const totalSteps = CASES.length * 5;
  const solvedTotalSteps = state.progress.reduce((sum, p) => sum + p.solvedSteps.length, 0);
  const percent = Math.round((solvedTotalSteps / totalSteps) * 100);
  const accuracy =
    state.totalAttempts === 0
      ? 100
      : Math.round((state.correctAttempts / state.totalAttempts) * 100);

  el.solvedCount.textContent = `${solvedCases} / ${CASES.length}`;
  el.accuracyRate.textContent = `${accuracy}%`;
  el.progressPercent.textContent = `${percent}%`;
  el.progressFill.style.width = `${percent}%`;
}

function renderTabs() {
  el.caseTabs.innerHTML = "";
  CASES.forEach((item, idx) => {
    const prog = state.progress[idx];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `case-tab ${idx === state.currentCaseIndex ? "active" : ""} ${
      prog.completed ? "solved" : ""
    }`;
    btn.innerHTML = `
      <span class="tab-status">${prog.completed ? "✔" : "🔒"}</span>
      <span>${item.code}: ${prog.completed ? item.person : "Geheim"}</span>
    `;
    btn.addEventListener("click", () => {
      state.currentCaseIndex = idx;
      renderAll();
    });
    el.caseTabs.appendChild(btn);
  });
}

function renderEvidence() {
  const item = CASES[state.currentCaseIndex];
  const prog = state.progress[state.currentCaseIndex];
  const stage = prog.solvedSteps.length;

  el.photoVisual.innerHTML = item.svg;
  el.photoVisual.className = `photo-visual blur-stage-${stage}`;
  el.caseCode.textContent = item.code;

  if (prog.completed) {
    el.suspectName.textContent = `${item.person} (${item.activityLabel})`;
    el.secretStamp.classList.add("hidden");
    el.unlockedStamp.classList.remove("hidden");
  } else {
    el.suspectName.textContent = "Unbekannte Person ???";
    el.secretStamp.classList.remove("hidden");
    el.unlockedStamp.classList.add("hidden");
  }

  el.clueLog.innerHTML = "";
  if (prog.solvedSteps.length === 0) {
    el.clueLog.innerHTML = `<li class="log-empty">Noch keine Hinweise entschlüsselt...</li>`;
  } else {
    prog.solvedSteps.forEach((stepIdx) => {
      const li = document.createElement("li");
      li.textContent = item.steps[stepIdx].note;
      el.clueLog.appendChild(li);
    });
  }
}

function renderQuestionArea() {
  const item = CASES[state.currentCaseIndex];
  const prog = state.progress[state.currentCaseIndex];

  // Step pills
  el.stepTracker.innerHTML = "";
  item.steps.forEach((s, idx) => {
    const pill = document.createElement("span");
    const isDone = prog.solvedSteps.includes(idx);
    const isCurrent = !prog.completed && idx === prog.currentStep;
    pill.className = `step-pill ${isDone ? "done" : ""} ${isCurrent ? "current" : ""}`;
    pill.textContent = `${idx + 1}. ${s.category}`;
    el.stepTracker.appendChild(pill);
  });

  if (prog.completed) {
    el.questionSheet.classList.add("hidden");
    el.caseSummary.classList.remove("hidden");
    el.summaryTitle.textContent = `${item.person} – ${item.activityLabel}`;
    el.summaryStory.textContent = item.summary;
    return;
  }

  el.questionSheet.classList.remove("hidden");
  el.caseSummary.classList.add("hidden");

  const stepIdx = prog.currentStep;
  const stepData = item.steps[stepIdx];
  const isStepSolved = prog.solvedSteps.includes(stepIdx);

  el.stepBadge.textContent = `Hinweis ${stepIdx + 1} von 5 · ${stepData.category}`;
  el.questionText.textContent = stepData.question;
  el.hintBox.textContent = `💡 Tipp: ${stepData.hint}`;
  el.hintBox.classList.add("hidden");
  el.feedbackBox.classList.add("hidden");
  el.btnNext.classList.add("hidden");

  const letters = ["A", "B", "C"];
  const options = getShuffledOptions(state.currentCaseIndex, stepIdx);
  el.optionsContainer.innerHTML = "";

  options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-letter">${letters[i]}</span>
      <span>${opt.text}</span>
    `;

    if (isStepSolved) {
      btn.disabled = true;
      if (opt.correct) btn.classList.add("correct");
    } else {
      btn.addEventListener("click", () => handleAnswer(btn, opt, stepData));
    }

    el.optionsContainer.appendChild(btn);
  });

  if (isStepSolved) {
    el.feedbackBox.textContent = stepData.explanation;
    el.feedbackBox.className = "feedback-box success";
    el.btnNext.classList.remove("hidden");
  }
}

function handleAnswer(clickedBtn, option, stepData) {
  state.totalAttempts += 1;

  if (option.correct) {
    state.correctAttempts += 1;
    clickedBtn.classList.add("correct");

    const allBtns = el.optionsContainer.querySelectorAll(".option-btn");
    allBtns.forEach((b) => (b.disabled = true));

    const prog = state.progress[state.currentCaseIndex];
    if (!prog.solvedSteps.includes(prog.currentStep)) {
      prog.solvedSteps.push(prog.currentStep);
    }

    el.feedbackBox.textContent = stepData.explanation;
    el.feedbackBox.className = "feedback-box success";
    el.btnNext.textContent =
      prog.currentStep === 4 ? "Akte abschließen & Foto enthüllen ➔" : "Nächster Hinweis ➔";
    el.btnNext.classList.remove("hidden");

    updateHUD();
    renderEvidence();
    renderTabs();
  } else {
    clickedBtn.classList.add("wrong");
    clickedBtn.disabled = true;
    el.feedbackBox.textContent =
      "Noch nicht ganz! Schau dir die Wortstellung oder den Tipp noch einmal an.";
    el.feedbackBox.className = "feedback-box error";
    updateHUD();
  }
}

function advanceStep() {
  const prog = state.progress[state.currentCaseIndex];
  if (prog.currentStep < 4) {
    prog.currentStep += 1;
  } else {
    prog.completed = true;
  }
  renderAll();
}

function renderReportModal() {
  el.reportList.innerHTML = "";
  CASES.forEach((item, idx) => {
    const prog = state.progress[idx];
    const div = document.createElement("div");
    div.className = "report-item";
    div.innerHTML = `
      <h4>${item.code}: ${prog.completed ? `${item.person} (${item.activityLabel})` : "Noch ungeklärt 🔒"}</h4>
      <p>${
        prog.completed
          ? item.summary
          : `Fortschritt: ${prog.solvedSteps.length} von 5 Hinweisen gelöst.`
      }</p>
    `;
    el.reportList.appendChild(div);
  });
}

function renderAll() {
  updateHUD();
  renderTabs();
  renderEvidence();
  renderQuestionArea();
}

el.btnHint.addEventListener("click", () => {
  el.hintBox.classList.toggle("hidden");
});

el.btnNext.addEventListener("click", advanceStep);

el.btnNextCase.addEventListener("click", () => {
  const nextUnsolved = state.progress.findIndex((p) => !p.completed);
  if (nextUnsolved !== -1) {
    state.currentCaseIndex = nextUnsolved;
  } else {
    state.currentCaseIndex = (state.currentCaseIndex + 1) % CASES.length;
  }
  renderAll();
});

el.btnReport.addEventListener("click", () => {
  renderReportModal();
  el.reportModal.classList.remove("hidden");
});

el.btnCloseModal.addEventListener("click", () => el.reportModal.classList.add("hidden"));
el.btnCloseModal2.addEventListener("click", () => el.reportModal.classList.add("hidden"));

el.btnReset.addEventListener("click", () => {
  state.currentCaseIndex = 0;
  state.totalAttempts = 0;
  state.correctAttempts = 0;
  state.progress = CASES.map(() => ({
    currentStep: 0,
    solvedSteps: [],
    completed: false,
    shuffledOptions: {}
  }));
  el.reportModal.classList.add("hidden");
  renderAll();
});

renderAll();