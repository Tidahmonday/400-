
"use strict";

/* =========================================
   J400+ APPLICATION ENGINE
   Guest Mode - Version 2.0
========================================= */

// SUBJECTS
const SUBJECTS = [
  { id: "english", name: "Use of English", icon: "📖" },
  { id: "mathematics", name: "Mathematics", icon: "📐" },
  { id: "physics", name: "Physics", icon: "⚡" },
  { id: "chemistry", name: "Chemistry", icon: "🧪" },
  { id: "biology", name: "Biology", icon: "🧬" },
  { id: "agric", name: "Agricultural Science", icon: "🌱" },
  { id: "geography", name: "Geography", icon: "🌍" },
  { id: "computer", name: "Computer Studies", icon: "💻" },
  { id: "furthermaths", name: "Further Mathematics", icon: "📊" }
];

// STARTER SYLLABUS
// These are initial sample topics, not the complete JAMB syllabus.
const SYLLABUS = {
  english: [
    {
      id: "en1",
      title: "Comprehension",
      content: `
        <h3>Understanding Comprehension</h3>
        <p>Comprehension is the ability to read a passage, understand its meaning and answer questions based on the information provided.</p>
        <h3>Important Skills</h3>
        <ul>
          <li>Identify the main idea of a passage.</li>
          <li>Understand the meaning of words in context.</li>
          <li>Identify the writer's purpose.</li>
          <li>Recognise facts and opinions.</li>
        </ul>
        <div class="key-point"><strong>400+ Key:</strong> Always read the passage carefully before selecting an answer. Avoid choosing answers based only on your personal knowledge.</div>
      `
    },
    {
      id: "en2",
      title: "Parts of Speech",
      content: `
        <h3>Parts of Speech</h3>
        <p>Parts of speech describe the different functions words perform in sentences.</p>
        <ul>
          <li><strong>Noun:</strong> Names a person, place, animal or thing.</li>
          <li><strong>Pronoun:</strong> Replaces a noun.</li>
          <li><strong>Verb:</strong> Shows an action or state.</li>
          <li><strong>Adjective:</strong> Describes a noun.</li>
          <li><strong>Adverb:</strong> Modifies a verb, adjective or another adverb.</li>
          <li><strong>Preposition:</strong> Shows relationships between words.</li>
          <li><strong>Conjunction:</strong> Joins words or clauses.</li>
          <li><strong>Interjection:</strong> Expresses sudden emotion.</li>
        </ul>
      `
    }
  ],

  mathematics: [
    {
      id: "m1",
      title: "Number Bases",
      content: `
        <h3>Introduction to Number Bases</h3>
        <p>A number base describes the number of different digits used in a number system.</p>
        <ul>
          <li>Binary uses base 2 (0 and 1).</li>
          <li>Octal uses base 8 (0 to 7).</li>
          <li>Decimal uses base 10 (0 to 9).</li>
          <li>Hexadecimal uses base 16.</li>
        </ul>
        <h3>Example</h3>
        <p>Convert 101 in base 2 to base 10:</p>
        <p>1 × 2² + 0 × 2¹ + 1 × 2⁰</p>
        <p>= 4 + 0 + 1</p>
        <p><strong>Answer = 5</strong></p>
        <div class="tip">Remember to multiply each digit by its corresponding power of the base.</div>
      `
    },
    {
      id: "m2",
      title: "Indices and Logarithms",
      content: `
        <h3>Indices</h3>
        <p>An index tells us how many times a number is multiplied by itself.</p>
        <p>For example: 2³ = 2 × 2 × 2 = 8.</p>
        <h3>Laws of Indices</h3>
        <ul>
          <li>aᵐ × aⁿ = aᵐ⁺ⁿ</li>
          <li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</li>
          <li>(aᵐ)ⁿ = aᵐⁿ</li>
          <li>a⁰ = 1, when a is not zero.</li>
        </ul>
        <h3>Logarithms</h3>
        <p>A logarithm is the power to which a base must be raised to obtain a number.</p>
        <p>log₂ 8 = 3 because 2³ = 8.</p>
      `
    }
  ],

  physics: [
    {
      id: "p1",
      title: "Measurements and Units",
      content: `
        <h3>Fundamental Quantities</h3>
        <p>Physics uses seven fundamental quantities in the International System of Units.</p>
        <ul>
          <li>Length — metre (m)</li>
          <li>Mass — kilogram (kg)</li>
          <li>Time — second (s)</li>
          <li>Electric current — ampere (A)</li>
          <li>Temperature — kelvin (K)</li>
          <li>Amount of substance — mole (mol)</li>
          <li>Luminous intensity — candela (cd)</li>
        </ul>
        <h3>Derived Quantities</h3>
        <p>Derived quantities are obtained from fundamental quantities.</p>
        <ul>
          <li>Velocity = displacement ÷ time</li>
          <li>Acceleration = change in velocity ÷ time</li>
          <li>Force = mass × acceleration</li>
          <li>Density = mass ÷ volume</li>
        </ul>
        <div class="key-point"><strong>400+ Key:</strong> Know the SI units and dimensions of common physical quantities.</div>
      `
    },
    {
      id: "p2",
      title: "Scalars and Vectors",
      content: `
        <h3>Scalar Quantities</h3>
        <p>Scalars have magnitude only.</p>
        <p>Examples: mass, distance, speed, time and temperature.</p>
        <h3>Vector Quantities</h3>
        <p>Vectors have both magnitude and direction.</p>
        <p>Examples: force, velocity, displacement and acceleration.</p>
        <h3>Vector Components</h3>
        <p>Horizontal component: Fx = F cos θ</p>
        <p>Vertical component: Fy = F sin θ</p>
        <div class="tip">Do not confuse speed with velocity or distance with displacement.</div>
      `
    },
    {
      id: "p3",
      title: "Motion and Kinematics",
      content: `
        <h3>Motion</h3>
        <p>Motion is the change in position of an object with time.</p>
        <h3>Important Terms</h3>
        <ul>
          <li>Distance: total path covered.</li>
          <li>Displacement: change in position in a particular direction.</li>
          <li>Speed: distance divided by time.</li>
          <li>Velocity: displacement divided by time.</li>
          <li>Acceleration: rate of change of velocity.</li>
        </ul>
        <h3>Equations of Uniform Acceleration</h3>
        <p>v = u + at</p>
        <p>s = ut + ½at²</p>
        <p>v² = u² + 2as</p>
      `
    }
  ],

  chemistry: [
    {
      id: "c1",
      title: "Atomic Structure",
      content: `
        <h3>What is an Atom?</h3>
        <p>An atom is the smallest unit of an element that retains its chemical properties.</p>
        <h3>Subatomic Particles</h3>
        <ul>
          <li>Proton: positive charge.</li>
          <li>Neutron: no electrical charge.</li>
          <li>Electron: negative charge.</li>
        </ul>
        <h3>Important Definitions</h3>
        <p>Atomic number = number of protons.</p>
        <p>Mass number = number of protons + number of neutrons.</p>
        <div class="key-point">In a neutral atom, the number of protons equals the number of electrons.</div>
      `
    },
    {
      id: "c2",
      title: "Periodic Table",
      content: `
        <h3>The Periodic Table</h3>
        <p>The periodic table arranges chemical elements according to their atomic numbers and recurring properties.</p>
        <ul>
          <li>Horizontal rows are called periods.</li>
          <li>Vertical columns are called groups.</li>
          <li>Metals are generally found on the left and centre.</li>
          <li>Non-metals are generally found on the right.</li>
        </ul>
        <h3>Periodic Trends</h3>
        <p>Atomic radius, ionisation energy and electronegativity show periodic trends across periods and down groups.</p>
      `
    }
  ],

  biology: [
    {
      id: "b1",
      title: "Characteristics of Living Things",
      content: `
        <h3>Living Organisms</h3>
        <p>Living things possess characteristics that distinguish them from non-living things.</p>
        <h3>Seven Characteristics</h3>
        <ul>
          <li>Movement</li>
          <li>Respiration</li>
          <li>Sensitivity</li>
          <li>Growth</li>
          <li>Reproduction</li>
          <li>Excretion</li>
          <li>Nutrition</li>
        </ul>
        <div class="key-point">Remember MRS GREN as a way of recalling these seven characteristics.</div>
      `
    },
    {
      id: "b2",
      title: "Cell Structure and Organisation",
      content: `
        <h3>The Cell</h3>
        <p>The cell is the basic structural and functional unit of life.</p>
        <h3>Cell Organelles</h3>
        <ul>
          <li>Nucleus: controls cell activities.</li>
          <li>Cell membrane: controls movement of substances.</li>
          <li>Cytoplasm: site of many chemical reactions.</li>
          <li>Mitochondrion: site of aerobic respiration.</li>
          <li>Ribosome: site of protein synthesis.</li>
          <li>Chloroplast: site of photosynthesis in plants.</li>
        </ul>
        <p>Plant cells also have a cellulose cell wall and a large permanent vacuole.</p>
      `
    }
  ],

  agric: [
    {
      id: "a1",
      title: "Agricultural Ecology",
      content: `
        <h3>Agricultural Ecology</h3>
        <p>Agricultural ecology studies the relationship between organisms and their agricultural environment.</p>
        <h3>Components of the Environment</h3>
        <ul>
          <li>Biotic factors: living components.</li>
          <li>Abiotic factors: non-living components.</li>
        </ul>
        <p>Examples of abiotic factors include sunlight, water, soil and temperature.</p>
      `
    }
  ],

  geography: [
    {
      id: "g1",
      title: "The Earth and Its Structure",
      content: `
        <h3>Structure of the Earth</h3>
        <p>The Earth consists of three major internal layers.</p>
        <ul>
          <li>Crust: the outermost solid layer.</li>
          <li>Mantle: the thick layer beneath the crust.</li>
          <li>Core: the central part of the Earth.</li>
        </ul>
        <p>The core is divided into the outer core and inner core.</p>
      `
    }
  ],

  computer: [
    {
      id: "cs1",
      title: "Introduction to Computers",
      content: `
        <h3>What is a Computer?</h3>
        <p>A computer is an electronic device that accepts data, processes it, stores it and produces information.</p>
        <h3>Basic Computer Operations</h3>
        <ul>
          <li>Input</li>
          <li>Processing</li>
          <li>Output</li>
          <li>Storage</li>
        </ul>
        <h3>Computer Components</h3>
        <p>Hardware refers to physical computer components. Software refers to programs and instructions.</p>
      `
    }
  ],

  furthermaths: [
    {
      id: "fm1",
      title: "Matrices",
      content: `
        <h3>Introduction to Matrices</h3>
        <p>A matrix is a rectangular arrangement of numbers in rows and columns.</p>
        <h3>Order of a Matrix</h3>
        <p>The order is written as rows × columns.</p>
        <p>A matrix with 2 rows and 3 columns has order 2 × 3.</p>
        <h3>Matrix Operations</h3>
        <ul>
          <li>Matrix addition</li>
          <li>Matrix subtraction</li>
          <li>Scalar multiplication</li>
          <li>Matrix multiplication</li>
        </ul>
      `
    }
  ]
};

// SAMPLE QUESTION BANK
// Add verified JAMB-style questions here as the syllabus expands.
const QUESTION_BANK = {
  p1: [
    {
      q: "What is the SI unit of mass?",
      o: ["Metre", "Kilogram", "Second", "Ampere"],
      a: 1,
      e: "The SI unit of mass is the kilogram."
    },
    {
      q: "Which quantity is measured in seconds?",
      o: ["Length", "Mass", "Time", "Force"],
      a: 2,
      e: "The second is the SI unit of time."
    },
    {
      q: "What is the SI unit of electric current?",
      o: ["Volt", "Ohm", "Ampere", "Watt"],
      a: 2,
      e: "Electric current is measured in amperes."
    },
    {
      q: "How many fundamental SI quantities are there?",
      o: ["Five", "Six", "Seven", "Eight"],
      a: 2,
      e: "There are seven fundamental SI quantities."
    },
    {
      q: "Which is a derived quantity?",
      o: ["Mass", "Time", "Length", "Velocity"],
      a: 3,
      e: "Velocity is derived from displacement divided by time."
    }
  ],

  p2: [
    {
      q: "Which of these is a scalar?",
      o: ["Force", "Velocity", "Mass", "Displacement"],
      a: 2,
      e: "Mass has magnitude but no direction."
    },
    {
      q: "Which quantity has magnitude and direction?",
      o: ["Time", "Temperature", "Speed", "Velocity"],
      a: 3,
      e: "Velocity is a vector quantity."
    },
    {
      q: "Distance is a ______ quantity.",
      o: ["Vector", "Scalar", "Derived vector", "Directional"],
      a: 1,
      e: "Distance has magnitude only."
    },
    {
      q: "Which is a vector quantity?",
      o: ["Energy", "Work", "Force", "Speed"],
      a: 2,
      e: "Force has magnitude and direction."
    },
    {
      q: "What does a vector have?",
      o: ["Magnitude only", "Direction only", "Magnitude and direction", "Neither"],
      a: 2,
      e: "A vector has both magnitude and direction."
    }
  ],

  m1: [
    {
      q: "What is the base of the binary number system?",
      o: ["2", "8", "10", "16"],
      a: 0,
      e: "Binary uses only two digits: 0 and 1."
    },
    {
      q: "Convert 101 in base 2 to decimal.",
      o: ["3", "4", "5", "6"],
      a: 2,
      e: "1×4 + 0×2 + 1×1 = 5."
    },
    {
      q: "Which digits are used in decimal?",
      o: ["0 to 1", "0 to 7", "0 to 9", "1 to 16"],
      a: 2,
      e: "Decimal uses ten digits, from 0 to 9."
    },
    {
      q: "What is the base of octal?",
      o: ["2", "8", "10", "16"],
      a: 1,
      e: "Octal is base 8."
    },
    {
      q: "What is 2³?",
      o: ["6", "8", "9", "12"],
      a: 1,
      e: "2 × 2 × 2 = 8."
    }
  ],

  c1: [
    {
      q: "Which subatomic particle has a positive charge?",
      o: ["Electron", "Neutron", "Proton", "Atom"],
      a: 2,
      e: "A proton carries a positive charge."
    },
    {
      q: "Which particle has no electrical charge?",
      o: ["Proton", "Neutron", "Electron", "Ion"],
      a: 1,
      e: "A neutron has no electrical charge."
    },
    {
      q: "What determines the atomic number?",
      o: ["Neutrons", "Electrons and neutrons", "Protons", "Mass"],
      a: 2,
      e: "Atomic number equals the number of protons."
    },
    {
      q: "Which particle has a negative charge?",
      o: ["Proton", "Neutron", "Electron", "Nucleus"],
      a: 2,
      e: "An electron has a negative charge."
    },
    {
      q: "Mass number is the sum of:",
      o: ["Protons and neutrons", "Electrons and protons", "Electrons and neutrons", "Only electrons"],
      a: 0,
      e: "Mass number equals protons plus neutrons."
    }
  ],

  b1: [
    {
      q: "What is the process by which organisms obtain food?",
      o: ["Excretion", "Nutrition", "Respiration", "Movement"],
      a: 1,
      e: "Nutrition is the process of obtaining and using food."
    },
    {
      q: "Which characteristic involves producing offspring?",
      o: ["Growth", "Sensitivity", "Reproduction", "Movement"],
      a: 2,
      e: "Reproduction produces new individuals."
    },
    {
      q: "What is the removal of metabolic waste called?",
      o: ["Nutrition", "Excretion", "Growth", "Movement"],
      a: 1,
      e: "Excretion removes metabolic waste."
    },
    {
      q: "Which characteristic means responding to stimuli?",
      o: ["Sensitivity", "Respiration", "Nutrition", "Growth"],
      a: 0,
      e: "Sensitivity is the ability to respond to changes."
    },
    {
      q: "Which process releases energy from food?",
      o: ["Excretion", "Respiration", "Reproduction", "Movement"],
      a: 1,
      e: "Respiration releases energy from food."
    }
  ]
};

// STATE
const STORAGE_KEY = "j400_guest_v2";

let saved = {};

try {
  saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
} catch (error) {
  saved = {};
}

const state = {
  subject: null,
  topic: null,
  questions: [],
  questionIndex: 0,
  score: 0,
  selected: false,
  cbtQuestions: [],
  cbtIndex: 0,
  cbtScore: 0,
  cbtSelected: false,
  cbtSubject: null,
  cbtStart: 0,
  completed: saved.completed || [],
  points: saved.points || 0,
  streak: saved.streak || 0,
  lastStudyDate: saved.lastStudyDate || ""
};

// HELPERS
function $(id) {
  return document.getElementById(id);
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    completed: state.completed,
    points: state.points,
    streak: state.streak,
    lastStudyDate: state.lastStudyDate
  }));

  updateDashboard();
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function recordStudyDay() {
  const current = today();

  if (state.lastStudyDate === current) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (state.lastStudyDate === yesterday.toISOString().slice(0, 10)) {
    state.streak++;
  } else {
    state.streak = 1;
  }

  state.lastStudyDate = current;
  saveProgress();
}

function level() {
  return Math.floor(state.points / 100) + 1;
}

function getTopics(subjectId) {
  return SYLLABUS[subjectId] || [];
}

function getTopic(topicId) {
  for (const subject of SUBJECTS) {
    const found = getTopics(subject.id).find(t => t.id === topicId);
    if (found) return found;
  }
  return null;
}

function isCompleted(id) {
  return state.completed.includes(id);
}

// SCREEN NAVIGATION
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(el => {
    el.classList.remove("active");
  });

  $(id).classList.add("active");
}

function showView(id) {
  document.querySelectorAll(".view").forEach(el => {
    el.classList.remove("active");
  });

  $(id).classList.add("active");

  $("sidebar").classList.remove("open");
}

function hideStudySections() {
  $("topic-list-container").classList.remove("hidden");
  $("lesson-container").classList.add("hidden");
  $("topic-test-container").classList.add("hidden");
}

// START BUTTON
$("start-btn").addEventListener("click", () => {
  showScreen("app");
  showView("dashboard-view");
  renderSubjects();
  updateDashboard();
  renderRanking();
});

// SUBJECT NAVIGATION
function renderSubjects() {
  $("subject-list").innerHTML = "";

  SUBJECTS.forEach(subject => {
    const button = document.createElement("button");

    button.type = "button";
    button.innerHTML = `${subject.icon} ${subject.name}`;

    button.addEventListener("click", () => {
      openSubject(subject.id);
    });

    const wrapper = document.createElement("li");
    wrapper.appendChild(button);

    $("subject-list").appendChild(wrapper);
  });
}

function openSubject(id) {
  state.subject = id;

  const subject = SUBJECTS.find(s => s.id === id);

  $("subject-title").textContent = subject.name;
  $("subject-description").textContent =
    "Study the topics carefully and prepare for your JAMB examination.";

  hideStudySections();

  showView("study-view");
  renderTopics();

  document.querySelectorAll(".subject-list button").forEach((button, index) => {
    button.classList.toggle("active", SUBJECTS[index].id === id);
  });

  document.querySelectorAll(".side-link").forEach(button => {
    button.classList.remove("active");
  });
}

// TOPIC LIST
function renderTopics() {
  const topics = getTopics(state.subject);

  $("topics-grid").innerHTML = "";

  if (!topics.length) {
    $("topics-grid").innerHTML =
      "<p>Topics are being prepared for this subject.</p>";
    return;
  }

  topics.forEach((topic, index) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "topic-card";

    if (isCompleted(topic.id)) {
      card.classList.add("completed");
    }

    card.innerHTML = `
      <h3>${index + 1}. ${topic.title}</h3>
      <p>${isCompleted(topic.id) ? "✓ Topic passed" : "Open lesson →"}</p>
    `;

    card.addEventListener("click", () => {
      openLesson(topic.id);
    });

    $("topics-grid").appendChild(card);
  });
}

// LESSON
function openLesson
