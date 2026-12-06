/* ==========================================
   THE READING ROOM — INTERACTIVE GAME ENGINE
   Six games. Five rounds each. Fresh replay.
========================================== */

const GAME_DATA = {

  verdict: [
    {
      title: "The Overrated Novel",
      story: "A bestselling novel receives endless praise, but readers complain that its plot moves slowly and its ending disappoints.",
      detail: "CHARGES: Excessive hype · Weak pacing · Unsatisfying conclusion",
      question: "Is the novel guilty of being overrated?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: [
        "THE JURY HAS SPOKEN. The hype has officially been put on trial.",
        "ACQUITTED! Perhaps the critics expected too much."
      ]
    },
    {
      title: "The Unforgivable Ending",
      story: "An author spends 400 pages developing a beautiful story, only to end it with an unexpected and controversial twist.",
      detail: "CHARGES: Emotional distress · Unresolved questions · Reader betrayal",
      question: "Should authors be held accountable for endings?",
      options: ["ABSOLUTELY", "ARTISTIC FREEDOM"],
      responses: [
        "The prosecution rests. Readers deserve closure!",
        "The defence wins. Not every story owes us a comfortable ending."
      ]
    },
    {
      title: "The Hyped Debut",
      story: "A debut author receives enormous publicity. The novel is enjoyable, but readers argue that the marketing promised more than the story delivered.",
      detail: "CHARGES: Excessive promotion · Inflated expectations",
      question: "Is the book guilty?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: [
        "GUILTY! The marketing department has some explaining to do.",
        "NOT GUILTY! A book should be judged on its own merits."
      ]
    },
    {
      title: "The Difficult Protagonist",
      story: "A novel follows a selfish, frustrating protagonist whose decisions repeatedly make readers question their loyalty.",
      detail: "CHARGES: Questionable decisions · Unlikable behaviour",
      question: "Does an unlikable protagonist ruin a book?",
      options: ["YES", "NOT AT ALL"],
      responses: [
        "The jury finds the protagonist guilty of testing everyone's patience.",
        "Acquitted! Complicated characters make interesting stories."
      ]
    },
    {
      title: "The Slow Burn",
      story: "A novel spends most of its pages developing its characters and setting before its central conflict becomes clear.",
      detail: "CHARGES: Slow pacing · Delayed action",
      question: "Is slow storytelling a literary crime?",
      options: ["GUILTY", "NOT GUILTY"],
      responses: [
        "The court agrees. Sometimes a story needs to get moving!",
        "Not guilty. Atmosphere and character development count too."
      ]
    }
  ],

  tbr: [
    {
      title: "The Return",
      plot: "A young woman returns to her hometown and discovers that the people she remembers have entirely different memories of the past.",
      characters: "Complicated, flawed and emotionally guarded.",
      writing: "Introspective prose, subtle humour and a slow-building atmosphere."
    },
    {
      title: "The Last Photograph",
      plot: "A family discovers an old photograph that raises questions about a relative nobody discusses.",
      characters: "A complicated family with conflicting loyalties.",
      writing: "Atmospheric, reflective and full of gradual revelations."
    },
    {
      title: "A Map of Silence",
      plot: "Two childhood friends reconnect years later, only to discover that they remember their shared past very differently.",
      characters: "Emotionally complex, occasionally unreliable.",
      writing: "Beautiful descriptions and quiet tension."
    },
    {
      title: "The Other Side of Home",
      plot: "A teenager moves to another country and struggles to understand where they belong.",
      characters: "Ambitious, uncertain and deeply human.",
      writing: "Accessible prose with humour and emotional depth."
    },
    {
      title: "Before the Rain",
      plot: "A small community faces a major change that threatens relationships built over generations.",
      characters: "An ensemble cast with competing interests.",
      writing: "Patient storytelling and vivid settings."
    }
  ],

  blind: [
    {
      title: "A Story of Two Worlds",
      description: "Two people from very different backgrounds form an unexpected friendship during a period of political change.",
      hint: "Historical fiction · Friendship · Society",
      reveal: "Your mystery book belongs to the world of historical and social fiction."
    },
    {
      title: "The Missing Letters",
      description: "A young woman discovers a collection of letters that slowly changes everything she knows about her family.",
      hint: "Family secrets · Mystery · The past",
      reveal: "You have entered the territory of family mysteries and literary suspense."
    },
    {
      title: "The Long Journey",
      description: "A young person leaves home in search of opportunity and must reconsider their identity along the way.",
      hint: "Coming of age · Identity · Migration",
      reveal: "A coming-of-age story with questions about identity and belonging."
    },
    {
      title: "The Forgotten Village",
      description: "An outsider arrives in a quiet village and discovers that its residents share a secret.",
      hint: "Atmospheric fiction · Mystery · Community",
      reveal: "Your mystery book sounds like atmospheric literary fiction."
    },
    {
      title: "The Final Summer",
      description: "A group of friends spend one summer together before their lives take very different directions.",
      hint: "Friendship · Growing up · Nostalgia",
      reveal: "A coming-of-age story about friendship and change."
    }
  ],

  hot: [
    {
      statement: "A beautiful writing style cannot save a boring story.",
      responses: [
        "YOU AGREE! Beautiful prose needs a story worth telling.",
        "YOU DISAGREE! Sometimes language itself is the experience."
      ]
    },
    {
      statement: "A book can be objectively well-written and still not be enjoyable.",
      responses: [
        "VALID! Literary quality and personal enjoyment aren't identical.",
        "CONTROVERSIAL! Perhaps enjoyment should count for more."
      ]
    },
    {
      statement: "The side characters are sometimes more interesting than the protagonist.",
      responses: [
        "EXACTLY! Sometimes the supporting cast steals the entire show.",
        "NOT CONVINCED! The protagonist deserves their moment."
      ]
    },
    {
      statement: "A sad ending does not automatically make a book profound.",
      responses: [
        "A VERY VALID TAKE. Sadness alone does not create depth.",
        "YOU DEFEND THE TRAGEDY! Emotional impact matters to you."
      ]
    },
    {
      statement: "People should stop treating popular books as automatically inferior.",
      responses: [
        "PREACH! Popularity and literary merit can coexist.",
        "THE DEBATE CONTINUES! Popularity can influence how books are received."
      ]
    }
  ],

  guess: [
    {
      question: "Which novel follows Ifemelu as she navigates identity, race and life between Nigeria and America?",
      options: ["Purple Hibiscus", "Americanah", "Half of a Yellow Sun"],
      answer: 1,
      explanation: "Americanah by Chimamanda Ngozi Adichie."
    },
    {
      question: "Which novel centres on the Nigerian Civil War through the lives of several characters?",
      options: ["Half of a Yellow Sun", "Dream Count", "The Thing Around Your Neck"],
      answer: 0,
      explanation: "Half of a Yellow Sun by Chimamanda Ngozi Adichie."
    },
    {
      question: "Which novel follows Kambili and her family?",
      options: ["Americanah", "Purple Hibiscus", "The Great Gatsby"],
      answer: 1,
      explanation: "Purple Hibiscus by Chimamanda Ngozi Adichie."
    },
    {
      question: "Which author wrote Things Fall Apart?",
      options: ["Wole Soyinka", "Chinua Achebe", "Chimamanda Ngozi Adichie"],
      answer: 1,
      explanation: "Things Fall Apart was written by Chinua Achebe."
    },
    {
      question: "Who wrote Jane Eyre?",
      options: ["Emily Brontë", "Jane Austen", "Charlotte Brontë"],
      answer: 2,
      explanation: "Jane Eyre was written by Charlotte Brontë."
    }
  ],

  character: [
    {
      title: "The Unreliable Friend",
      story: "A character repeatedly hurts their closest friends but insists that everything was done for their protection.",
      question: "How do you classify this character?",
      options: ["MISUNDERSTOOD", "UNJUSTIFIED"],
      responses: [
        "THE DEFENCE HAS BEEN HEARD. Perhaps their intentions deserve consideration.",
        "CASE CLOSED? Good intentions do not automatically excuse harmful decisions."
      ]
    },
    {
      title: "The Ambitious Sibling",
      story: "A character pursues personal success, even when their decisions create tension within their family.",
      question: "Are they wrong to put their ambitions first?",
      options: ["JUSTIFIED", "SELFISH"],
      responses: [
        "THE DEFENCE WINS. Personal ambition is not automatically selfish.",
        "THE PROSECUTION RESTS. Ambition should not come at everyone else's expense."
      ]
    },
    {
      title: "The Silent Witness",
      story: "A character knows the truth about a serious misunderstanding but remains silent to protect someone they love.",
      question: "Can silence be justified?",
      options: ["YES", "NO"],
      responses: [
        "A DEFENSIBLE POSITION. Loyalty can make difficult decisions complicated.",
        "THE COURT DISAGREES. Silence can cause damage too."
      ]
    },
    {
      title: "The Betrayed Leader",
      story: "A character becomes increasingly controlling after being betrayed by people they trusted.",
      question: "Does betrayal excuse their behaviour?",
      options: ["UNDERSTANDABLE", "UNACCEPTABLE"],
      responses: [
        "THE DEFENCE HAS A POINT. Context matters when judging a character.",
        "THE PROSECUTION WINS. Being hurt does not justify hurting everyone else."
      ]
    },
    {
      title: "The Reluctant Hero",
      story: "A character refuses to help others because they believe the responsibility should never have been theirs.",
      question: "Are they selfish or simply setting boundaries?",
      options: ["SELFISH", "SETTING BOUNDARIES"],
      responses: [
        "THE COURT FINDS THEM GUILTY. Sometimes responsibility comes with difficult choices.",
        "ACQUITTED! Nobody is obligated to solve every problem."
      ]
    }
  ]
};


/* ==========================================
   SHARED GAME ENGINE
========================================== */

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

const GAME_CONFIG = {
  verdict: {
    section: "verdict",
    title: "THE VERDICT",
    type: "opinion"
  },
  tbr: {
    section: "tbr",
    title: "THE TBR TEST",
    type: "tbr"
  },
  blind: {
    section: "blind-date",
    title: "COVER STORY: UNKNOWN",
    type: "blind"
  },
  hot: {
    section: "hot-take",
    title: "THE HOT TAKE DESK",
    type: "hot"
  },
  guess: {
    section: "guess",
    title: "WHO SAID THAT?",
    type: "quiz"
  },
  character: {
    section: "character",
    title: "THE CHARACTER FILES",
    type: "opinion"
  }
};

const gameStates = {};

function getPanel(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return null;

  return section.querySelector(
    ".paper-panel, .mystery-card"
  );
}

function startGame(gameId) {
  const config = GAME_CONFIG[gameId];
  if (!config) return;

  const panel = getPanel(config.section);
  if (!panel) return;

  gameStates[gameId] = {
    rounds: shuffle(GAME_DATA[gameId]),
    current: 0,
    score: 0,
    answers: []
  };

  renderRound(gameId);
}

function renderRound(gameId) {
  const config = GAME_CONFIG[gameId];
  const state = gameStates[gameId];
  const panel = getPanel(config.section);

  if (!panel) return;

  if (state.current >= state.rounds.length) {
    showFinalResult(gameId);
    return;
  }

  const round = state.rounds[state.current];

  panel.replaceChildren();

  const progress = makeElement(
    "div",
    "game-progress",
    `ROUND ${state.current + 1} OF ${state.rounds.length}`
  );

  const progressBar = makeElement("div", "game-progress-track");
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-label", `${config.title} progress`);
  progressBar.setAttribute("aria-valuemin", "0");
  progressBar.setAttribute("aria-valuemax", String(state.rounds.length));
  progressBar.setAttribute("aria-valuenow", String(state.current + 1));
  const progressFill = makeElement("div", "game-progress-fill");

  progressFill.style.width =
    `${((state.current + 1) / state.rounds.length) * 100}%`;

  progressBar.appendChild(progressFill);

  panel.append(progress, progressBar);

  if (config.type === "tbr") renderTBR(panel, round);
  else if (config.type === "blind") renderBlind(panel, round);
  else if (config.type === "hot") renderHot(panel, round);
  else if (config.type === "quiz") renderQuiz(panel, round);
  else renderOpinion(panel, round, gameId);
}

function addQuestion(panel, label, title) {
  panel.appendChild(makeElement("span", "case-label", label));
  panel.appendChild(makeElement("h3", "", title));
}

function addChoices(panel, options, callback, quiz = false) {
  const container = makeElement(
    "div",
    quiz ? "quiz-options" : "choice-row"
  );

  options.forEach((option, index) => {
    const button = makeElement(
      "button",
      quiz ? "quiz-option" : "choice-btn",
      option
    );

    button.type = "button";

    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      callback(index);
    });

    container.appendChild(button);
  });

  panel.appendChild(container);
}

function addResponse(panel, message, gameId) {
  panel.appendChild(makeElement("div", "game-result visible", message));

  const next = makeElement("button", "replay-button", "NEXT ROUND →");
  next.type = "button";
  next.style.marginTop = "18px";
  next.addEventListener("click", () => {
    const state = gameStates[gameId];
    if (!state) return;
    state.current++;
    renderRound(gameId);
  });

  panel.appendChild(next);
}


/* ==========================================
   THE VERDICT + CHARACTER FILES
========================================== */

function renderOpinion(panel, round, gameId) {
  addQuestion(
    panel,
    gameId === "verdict" ? "CASE FILE" : "PERSON OF INTEREST",
    round.title
  );

  panel.appendChild(makeElement("p", "", round.story));
  panel.appendChild(makeElement("p", "question", round.detail || round.question));

  addChoices(panel, round.options, index => {
    const response = round.responses[index];

    gameStates[gameId].answers.push({ prompt: round.title, choice: round.options[index] });
    addResponse(panel, response, gameId);
  });
}


/* ==========================================
   THE TBR TEST
========================================== */

function renderTBR(panel, round) {
  addQuestion(panel, "BOOK DOSSIER", round.title);

  const clues = [
    ["01 — THE PLOT", round.plot],
    ["02 — THE CHARACTERS", round.characters],
    ["03 — THE WRITING", round.writing]
  ];

  clues.forEach(([heading, description]) => {
    const clue = makeElement("div", "clue");
    clue.append(
      makeElement("span", "", heading),
      makeElement("p", "", description)
    );
    panel.appendChild(clue);
  });

  panel.appendChild(
    makeElement("p", "question", "Does this book pass your test?")
  );

  addChoices(panel, ["ADD TO MY TBR", "NOT CONVINCED"], index => {
    const messages = [
      "A new addition to your reading list! Let's hope it lives up to its promise.",
      "Your TBR list remains protected. Not every book is for everyone."
    ];

    gameStates.tbr.answers.push({ prompt: round.title, choice: index === 0 ? "ADD TO MY TBR" : "NOT CONVINCED" });
    addResponse(panel, messages[index], "tbr");
  });
}


/* ==========================================
   COVER STORY: UNKNOWN
========================================== */

function renderBlind(panel, round) {
  addQuestion(panel, "YOUR MYSTERY BOOK", round.title);

  panel.appendChild(makeElement("p", "", round.description));
  panel.appendChild(
    makeElement("p", "mystery-hint", round.hint)
  );

  addChoices(panel, ["I'D TAKE THE CHANCE", "NOT MY KIND OF BOOK"], index => {
    const message = index === 0
      ? `BRAVE CHOICE! ${round.reveal}`
      : "Fair enough. Sometimes a reader needs a little more information.";

    gameStates.blind.answers.push({ prompt: round.title, choice: index === 0 ? "I'D TAKE THE CHANCE" : "NOT MY KIND OF BOOK" });
    addResponse(panel, message, "blind");
  });
}


/* ==========================================
   THE HOT TAKE DESK
========================================== */

function renderHot(panel, round) {
  addQuestion(panel, "TODAY'S OPINION", round.statement);

  panel.appendChild(
    makeElement("p", "", "Literary wisdom or outrageous oversimplification?")
  );

  addChoices(panel, ["VALID TAKE", "BAD TAKE"], index => {
    gameStates.hot.answers.push({ prompt: round.statement, choice: index === 0 ? "VALID TAKE" : "BAD TAKE" });
    addResponse(panel, round.responses[index], "hot");
  });
}


/* ==========================================
   WHO SAID THAT?
========================================== */

function renderQuiz(panel, round) {
  addQuestion(panel, "LITERARY QUESTION", round.question);

  const options = shuffle(
    round.options.map((text, originalIndex) => ({
      text,
      correct: originalIndex === round.answer
    }))
  );

  const container = makeElement("div", "quiz-options");

  options.forEach(option => {
    const button = makeElement("button", "quiz-option", option.text);
    button.type = "button";

    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });

      gameStates.guess.answers.push({
        prompt: round.question,
        choice: option.text,
        correct: option.correct
      });

      if (option.correct) {
        gameStates.guess.score++;
        addResponse(
          panel,
          `CORRECT! 🎉 ${round.explanation}`,
          "guess"
        );
      } else {
        addResponse(
          panel,
          `NOT QUITE! ${round.explanation}`,
          "guess"
        );
      }
    });

    container.appendChild(button);
  });

  panel.appendChild(container);
}


/* ==========================================
   SHAREABLE RESULTS
========================================== */

function buildShareText(gameId) {
  const config = GAME_CONFIG[gameId];
  const state = gameStates[gameId];
  const sectionUrl = `${window.location.origin}${window.location.pathname}#${config.section}`;
  const lines = [`I just played ${config.title} on My Literary Corner!`];

  if (config.type === "quiz") {
    lines.push(`My score: ${state.score}/${state.rounds.length}.`);
  } else {
    lines.push(`I completed ${state.rounds.length} rounds.`);
  }

  if (state.answers.length) {
    lines.push("My answers:");
    state.answers.forEach((answer, index) => {
      const marker = answer.correct === undefined ? "" : (answer.correct ? " ✓" : " ✗");
      lines.push(`${index + 1}. ${answer.prompt} — ${answer.choice}${marker}`);
    });
  }

  lines.push(`Play here: ${sectionUrl}`);
  return lines.join("\n");
}

async function shareGameResult(gameId, button, status) {
  const text = buildShareText(gameId);
  const shareData = { title: "My Literary Corner", text, url: window.location.href.split("#")[0] + `#${GAME_CONFIG[gameId].section}` };

  button.disabled = true;
  status.textContent = "Preparing your result…";

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      status.textContent = "Your result is ready to share.";
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      status.textContent = "Result copied. Paste it wherever you want to share it.";
      return;
    }

    const temporary = makeElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    status.textContent = copied
      ? "Result copied. Paste it wherever you want to share it."
      : "Sharing is unavailable in this browser. You can still screenshot your result.";
  } catch (error) {
    if (error && error.name === "AbortError") {
      status.textContent = "Share cancelled.";
    } else {
      status.textContent = "Could not share automatically. Try screenshotting your result.";
    }
  } finally {
    button.disabled = false;
  }
}

/* ==========================================
   FINAL RESULTS + REPLAY
========================================== */

function showFinalResult(gameId) {
  const config = GAME_CONFIG[gameId];
  const state = gameStates[gameId];
  const panel = getPanel(config.section);

  panel.replaceChildren();

  panel.appendChild(
    makeElement("span", "case-label", "SESSION COMPLETE")
  );

  panel.appendChild(
    makeElement("h3", "", "THAT'S A WRAP!")
  );

  if (config.type === "quiz") {
    panel.appendChild(
      makeElement(
        "p",
        "final-score",
        `YOUR SCORE: ${state.score} / ${state.rounds.length}`
      )
    );

    let comment;

    if (state.score === 5) {
      comment = "A literary mastermind. The library is proud.";
    } else if (state.score >= 3) {
      comment = "A solid performance. Your literary knowledge is growing.";
    } else {
      comment = "A few surprises! Time to revisit your bookshelves.";
    }

    panel.appendChild(makeElement("p", "", comment));
  } else {
    panel.appendChild(
      makeElement(
        "p",
        "",
        `You completed all ${state.rounds.length} rounds.`
      )
    );

    panel.appendChild(
      makeElement(
        "p",
        "",
        "Your choices are included in this session's result. The debate continues!"
      )
    );
  }

  const replay = makeElement(
    "button",
    "replay-button",
    "PLAY AGAIN ↻"
  );

  replay.type = "button";
  replay.addEventListener("click", () => startGame(gameId));

  const share = makeElement("button", "replay-button game-share-button", "SHARE MY RESULT ↗");
  share.type = "button";
  share.addEventListener("click", () => shareGameResult(gameId, share, status));

  const status = makeElement("span", "share-status");
  status.setAttribute("aria-live", "polite");

  panel.append(replay, share, status);
}


/* ==========================================
   INITIALISE ALL SIX GAMES
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  Object.keys(GAME_CONFIG).forEach(startGame);
});
