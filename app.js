
"use strict";

const SUBJECTS = [
  {id:"english",name:"Use of English",icon:"📖"},
  {id:"maths",name:"Mathematics",icon:"📐"},
  {id:"physics",name:"Physics",icon:"⚡"},
  {id:"chemistry",name:"Chemistry",icon:"🧪"},
  {id:"biology",name:"Biology",icon:"🧬"},
  {id:"agric",name:"Agricultural Science",icon:"🌱"},
  {id:"geography",name:"Geography",icon:"🌍"},
  {id:"computer",name:"Computer Studies",icon:"💻"},
  {id:"furthermaths",name:"Further Mathematics",icon:"📊"}
];

const SYLLABUS = {
  physics:[
    {
      id:"p1",
      title:"Measurements and Units",
      content:`<h3>1. Fundamental and Derived Quantities</h3>
      <p>There are seven SI base quantities: length (metre), mass (kilogram), time (second), electric current (ampere), temperature (kelvin), amount of substance (mole), and luminous intensity (candela).</p>
      <p>Derived quantities are formed from base quantities. For example, force = mass × acceleration, so its SI unit is kg m s⁻² (newton).</p>
      <div class="key-point"><strong>400+ Key:</strong> Learn the SI units and dimensions of common physical quantities.</div>
      <h3>2. Dimensions</h3>
      <ul>
      <li>Velocity: [LT⁻¹]</li>
      <li>Acceleration: [LT⁻²]</li>
      <li>Force: [MLT⁻²]</li>
      <li>Work/energy: [ML²T⁻²]</li>
      <li>Pressure: [ML⁻¹T⁻²]</li>
      </ul>
      <h3>3. Accuracy and Precision</h3>
      <p>Accuracy describes closeness to the true value. Precision describes how close repeated measurements are to one another. Errors may be systematic or random.</p>`
    },
    {
      id:"p2",
      title:"Scalars and Vectors",
      content:`<h3>Scalars and vectors</h3>
      <p>A scalar has magnitude only, such as mass, time, speed and energy. A vector has magnitude and direction, such as displacement, velocity, acceleration and force.</p>
      <div class="key-point"><strong>Exam distinction:</strong> Speed is scalar while velocity is vector. Distance is scalar while displacement is vector.</div>
      <h3>Vector components</h3>
      <p>For a vector F at angle θ to the horizontal: Fx = F cos θ and Fy = F sin θ. The resultant magnitude is R = √(Fx² + Fy²).</p>`
    },
    {
      id:"p3",
      title:"Motion (Kinematics)",
      content:`<h3>Describing motion</h3>
      <p>Distance is the total path travelled; displacement is the straight-line change in position with direction. Speed is distance divided by time, while velocity is displacement divided by time.</p>
      <h3>Equations of uniformly accelerated motion</h3>
      <ul>
      <li>v = u + at</li>
      <li>s = ut + ½at²</li>
      <li>v² = u² + 2as</li>
      </ul>
      <p>Here u is initial velocity, v is final velocity, a is acceleration, t is time and s is displacement.</p>`
    }
  ],

  maths:[
    {
      id:"m1",
      title:"Number Bases",
      content:`<h3>Number bases</h3>
      <p>A number base tells us how many digits are used. Decimal is base 10; binary is base 2 and uses only 0 and 1.</p>
      <p>In base 10, 352 = 3×10² + 5×10¹ + 2×10⁰. In base 2, 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀.</p>`
    },
    {
      id:"m2",
      title:"Fractions, Decimals and Percentages",
      content:`<h3>Conversions</h3>
      <p>A percentage means out of 100. To convert a fraction to a percentage, multiply by 100%. To convert a percentage to a decimal, divide by 100.</p>
      <div class="key-point">Example: ¼ = 0.25 = 25%.</div>`
    },
    {
      id:"m3",
      title:"Algebra",
      content:`<h3>Basic algebra</h3>
      <p>Collect like terms and use inverse operations to solve equations.</p>
      <p>Example: 3x + 5 = 20. Subtract 5 from both sides: 3x = 15. Divide by 3: x = 5.</p>`
    }
  ],

  chemistry:[
    {
      id:"c1",
      title:"Atomic Structure",
      content:`<h3>Structure of the atom</h3>
      <p>An atom contains protons and neutrons in the nucleus, with electrons occupying regions around the nucleus. A proton has charge +1, an electron −1 and a neutron 0.</p>
      <p>Atomic number is the number of protons. Mass number is the total number of protons and neutrons.</p>`
    },
    {
      id:"c2",
      title:"Chemical Bonding",
      content:`<h3>Types of bonding</h3>
      <p>Ionic bonding involves transfer of electrons, usually between a metal and a non-metal. Covalent bonding involves sharing of electron pairs between atoms.</p>`
    },
    {
      id:"c3",
      title:"Acids, Bases and Salts",
      content:`<h3>Acids and bases</h3>
      <p>Acids produce hydrogen ions in aqueous solution. Alkalis are soluble bases that produce hydroxide ions. Neutralisation is the reaction between an acid and a base to form salt and water.</p>`
    }
  ],

  biology:[
    {
      id:"b1",
      title:"The Cell",
      content:`<h3>Cell structure</h3>
      <p>The cell is the basic structural and functional unit of life. The cell membrane controls movement of substances. The nucleus contains genetic material. The cytoplasm is where many cell activities occur.</p>
      <p>Plant cells usually have a cellulose cell wall, chloroplasts and a large permanent vacuole.</p>`
    },
    {
      id:"b2",
      title:"Nutrition",
      content:`<h3>Nutrition in living organisms</h3>
      <p>Nutrition is the process by which organisms obtain and use food. Green plants make food by photosynthesis using light energy, carbon dioxide and water.</p>`
    },
    {
      id:"b3",
      title:"Ecology",
      content:`<h3>Ecology</h3>
      <p>Ecology is the study of relationships between organisms and their environment. A food chain shows the transfer of energy from one organism to another.</p>`
    }
  ],

  english:[
    {
      id:"e1",
      title:"Parts of Speech",
      content:`<h3>Parts of speech</h3>
      <p>Nouns name people, places or things. Verbs express actions or states. Adjectives describe nouns; adverbs modify verbs, adjectives or other adverbs. Pronouns replace nouns, while prepositions show relationships.</p>`
    },
    {
      id:"e2",
      title:"Comprehension",
      content:`<h3>Reading comprehension</h3>
      <p>Read the passage carefully, identify the main idea, and answer using information supported by the passage. Pay attention to context when interpreting unfamiliar words.</p>`
    },
    {
      id:"e3",
      title:"Vocabulary",
      content:`<h3>Vocabulary</h3>
      <p>Build vocabulary by learning meanings, synonyms, antonyms, idioms and how words function in sentences.</p>`
    }
  ],

  agric:[
    {
      id:"a1",
      title:"Agricultural Ecology",
      content:`<h3>Agricultural ecology</h3>
      <p>Agricultural ecology studies relationships between crops, livestock, soil, climate and other environmental factors. Soil, water and sunlight are important for production.</p>`
    }
  ],

  geography:[
    {
      id:"g1",
      title:"The Earth and Solar System",
      content:`<h3>The Earth</h3>
      <p>Earth is one of the planets orbiting the Sun. Rotation causes day and night, while revolution around the Sun, together with the tilt of Earth's axis, is related to the seasons.</p>`
    }
  ],

  computer:[
    {
      id:"cs1",
      title:"Computer Fundamentals",
      content:`<h3>Computer fundamentals</h3>
      <p>A computer accepts data as input, processes it, stores it and produces information as output. Hardware refers to physical components; software refers to programs and instructions.</p>`
    }
  ],

  furthermaths:[
    {
      id:"fm1",
      title:"Functions",
      content:`<h3>Functions</h3>
      <p>A function maps each allowed input to exactly one output. The domain is the set of allowed inputs and the range is the set of resulting outputs.</p>`
    }
  ]
};

const QUESTIONS = [
  {
    q:"What is the SI unit of force?",
    o:["Joule","Newton","Watt","Pascal"],
    a:1,
    e:"Force is measured in newtons (N)."
  },
  {
    q:"Which of these is a vector quantity?",
    o:["Mass","Time","Velocity","Temperature"],
    a:2,
    e:"Velocity has magnitude and direction."
  },
  {
    q:"What is 25% expressed as a decimal?",
    o:["2.5","0.25","0.025","25"],
    a:1,
    e:"25 ÷ 100 = 0.25."
  },
  {
    q:"Which organelle contains most of a cell's genetic material?",
    o:["Nucleus","Ribosome","Cell wall","Vacuole"],
    a:0,
    e:"The nucleus contains the cell's chromosomes."
  },
  {
    q:"A solution with pH less than 7 is generally:",
    o:["Alkaline","Neutral","Acidic","Salty"],
    a:2,
    e:"Acidic solutions have pH below 7."
  }
];

const state = {
  subject:null,
  topic:null,
  correct:0,
  mastered:[],
  quiz:[],
  quizIndex:0,
  quizScore:0,
  answered:false
};

const $ = id => document.getElementById(id);

function showView(name) {
  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
  });

  const target = $(name + "-view");
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle("active",button.dataset.view===name);
  });
}

function renderSubjects() {
  $("subject-list").innerHTML = SUBJECTS.map(subject => `
    <li>
      <button class="subject-btn" type="button"
        data-subject="${subject.id}">
        <span>${subject.icon}</span>${subject.name}
      </button>
    </li>
  `).join("");
}

function openSubject(id) {
  const subject = SUBJECTS.find(item => item.id===id);
  if (!subject) return;

  state.subject = id;
  state.topic = null;

  document.querySelectorAll(".subject-btn").forEach(button => {
    button.classList.toggle("active",button.dataset.subject===id);
  });

  $("subject-title").textContent = subject.icon + " " + subject.name;
  $("subject-desc").textContent = "Choose a topic to study. Complete topics to track your progress.";

  $("topic-list-container").classList.remove("hidden");
  $("lesson-container").classList.add("hidden");

  const topics = SYLLABUS[id] || [];

  $("topics-grid").innerHTML = topics.length
    ? topics.map(topic => `
      <button class="topic-card" type="button"
        data-topic="${topic.id}">
        <h3>${topic.title}</h3>
        <p>Open lesson →</p>
      </button>
    `).join("")
    : `<div class="topic-card">
        <h3>Topics coming soon</h3>
        <p>More lessons will be added.</p>
      </div>`;

  showView("study");
}

function openLesson(topicId) {
  const topic = (SYLLABUS[state.subject] || [])
    .find(item => item.id===topicId);

  if (!topic) return;

  state.topic = topic;

  $("topic-list-container").classList.add("hidden");
  $("lesson-container").classList.remove("hidden");

  $("lesson-title").textContent = topic.title;
  $("lesson-content").innerHTML = topic.content;

  $("lesson-done").textContent =
    state.mastered.includes(topic.id)
    ? "Topic mastered ✓"
    : "Mark topic as mastered";
}

function updateProgress() {
  $("user-score").textContent = state.correct + " pts";
  $("total-correct").textContent = state.correct;
  $("topics-passed").textContent = state.mastered.length;

  $("current-streak").textContent = "0";
  $("user-streak").textContent = "🔥 0";

  let level = "Level 1";

  if (state.correct >= 20) level = "Level 3";
  else if (state.correct >= 5) level = "Level 2";

  $("ranking-list").innerHTML = `
    <div class="ranking-row">
      <span>1</span>
      <strong>You</strong>
      <span>${state.correct}</span>
      <span>0</span>
      <span>${level}</span>
    </div>
  `;
}

function startQuiz() {
  state.quiz = [...QUESTIONS].sort(() => Math.random() - .5);
  state.quizIndex = 0;
  state.quizScore = 0;
  state.answered = false;

  $("cbt-start").classList.add("hidden");
  $("cbt-feedback").textContent = "";

  renderQuestion();
}

function renderQuestion() {
  const question = state.quiz[state.quizIndex];

  if (!question) {
    $("cbt-question").textContent =
      `Test complete! You scored ${state.quizScore} out of ${state.quiz.length}.`;

    $("cbt-options").innerHTML = "";
    $("cbt-counter").textContent = "Completed";
    $("cbt-next").disabled = true;
    $("cbt-start").classList.remove("hidden");
    $("cbt-start").textContent = "Try Again";

    state.correct += state.quizScore;
    updateProgress();
    return;
  }

  state.answered = false;

  $("cbt-counter").textContent =
    `Question ${state.quizIndex+1} of ${state.quiz.length}`;

  $("cbt-score").textContent = `Score: ${state.quizScore}`;
  $("cbt-question").textContent = question.q;
  $("cbt-feedback").textContent = "";
  $("cbt-next").disabled = true;

  $("cbt-options").innerHTML = question.o.map((option,index) => `
    <button class="option-btn" type="button"
      data-option="${index}">
      ${String.fromCharCode(65+index)}. ${option}
    </button>
  `).join("");
}

function answerQuestion(index) {
  if (state.answered) return;

  state.answered = true;

  const question = state.quiz[state.quizIndex];

  document.querySelectorAll(".option-btn").forEach((button,i) => {
    button.disabled = true;

    if (i===question.a) {
      button.classList.add("correct");
    } else if (i===index) {
      button.classList.add("wrong");
    }
  });

  if (index===question.a) {
    state.quizScore++;
    $("cbt-feedback").textContent = "Correct! " + question.e;
  } else {
    $("cbt-feedback").textContent = "Not quite. " + question.e;
  }

  $("cbt-score").textContent = `Score: ${state.quizScore}`;
  $("cbt-next").disabled = false;
}

document.addEventListener("DOMContentLoaded", () => {
  renderSubjects();
  updateProgress();

  $("subject-list").addEventListener("click",event => {
    const button = event.target.closest("[data-subject]");
    if (button) openSubject(button.dataset.subject);
  });

  $("topics-grid").addEventListener("click",event => {
    const button = event.target.closest("[data-topic]");
    if (button) openLesson(button.dataset.topic);
  });

  $("back-to-topics").addEventListener("click",() => {
    if (state.subject) openSubject(state.subject);
  });

  $("lesson-done").addEventListener("click",() => {
    if (state.topic && !state.mastered.includes(state.topic.id)) {
      state.mastered.push(state.topic.id);
      updateProgress();
      $("lesson-done").textContent = "Topic mastered ✓";
    }
  });

  document.querySelector(".top-nav").addEventListener("click",event => {
    const button = event.target.closest("[data-view]");
    if (button) showView(button.dataset.view);
  });

  $("cbt-start").addEventListener("click",startQuiz);

  $("cbt-options").addEventListener("click",event => {
    const button = event.target.closest("[data-option]");
    if (button) answerQuestion(Number(button.dataset.option));
  });

  $("cbt-next").addEventListener("click",() => {
    if (!state.answered) return;
    state.quizIndex++;
    renderQuestion();
  });
});
