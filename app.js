
"use strict";

/* =========================================
   J400+ — MAIN APPLICATION
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const $ = (id) => document.getElementById(id);

  /* =========================================
     SUBJECTS AND TOPICS
     ========================================= */

  const SUBJECTS = [
    {
      name: "Use of English",
      icon: "📖",
      description: "Improve your comprehension, grammar and vocabulary.",
      topics: [
        "Comprehension",
        "Lexis and Structure",
        "Oral English",
        "Summary",
        "Sentence Interpretation"
      ]
    },
    {
      name: "Mathematics",
      icon: "📐",
      description: "Build your mathematical problem-solving skills.",
      topics: [
        "Number Bases",
        "Fractions and Decimals",
        "Indices",
        "Logarithms",
        "Algebra",
        "Quadratic Equations",
        "Geometry",
        "Trigonometry",
        "Statistics",
        "Probability"
      ]
    },
    {
      name: "Physics",
      icon: "⚛️",
      description: "Understand the laws and principles of Physics.",
      topics: [
        "Measurements",
        "Motion",
        "Force",
        "Work, Energy and Power",
        "Heat",
        "Waves",
        "Sound",
        "Light",
        "Electricity",
        "Magnetism"
      ]
    },
    {
      name: "Chemistry",
      icon: "🧪",
      description: "Understand matter, reactions and chemical principles.",
      topics: [
        "Nature of Matter",
        "Atomic Structure",
        "Periodic Table",
        "Chemical Bonding",
        "Chemical Reactions",
        "Acids, Bases and Salts",
        "Gas Laws",
        "Electrolysis",
        "Organic Chemistry"
      ]
    },
    {
      name: "Biology",
      icon: "🧬",
      description: "Study living organisms and their environment.",
      topics: [
        "Characteristics of Living Things",
        "Cell Structure",
        "Nutrition",
        "Transport Systems",
        "Respiration",
        "Excretion",
        "Reproduction",
        "Genetics",
        "Ecology",
        "Evolution"
      ]
    },
    {
      name: "Agricultural Science",
      icon: "🌱",
      description: "Learn the principles of agriculture.",
      topics: [
        "Soil Science",
        "Crop Production",
        "Animal Production",
        "Farm Tools",
        "Agricultural Economics"
      ]
    },
    {
      name: "Geography",
      icon: "🌍",
      description: "Understand the Earth and its environment.",
      topics: [
        "The Earth",
        "Weather and Climate",
        "Rocks",
        "Map Reading",
        "Population",
        "Environmental Resources"
      ]
    },
    {
      name: "Computer Studies",
      icon: "💻",
      description: "Learn computing concepts and technology.",
      topics: [
        "Introduction to Computers",
        "Computer Hardware",
        "Computer Software",
        "Data Processing",
        "Computer Networks",
        "Internet"
      ]
    },
    {
      name: "Further Mathematics",
      icon: "📊",
      description: "Explore advanced mathematical concepts.",
      topics: [
        "Functions",
        "Differentiation",
        "Integration",
        "Matrices",
        "Vectors",
        "Complex Numbers"
      ]
    }
  ];

  /* =========================================
     SAMPLE LESSONS
     More lessons can be added here.
     ========================================= */

  const LESSONS = {
    "Number Bases": `
      <h2>1. Introduction to Number Bases</h2>
      <p>A number base is the number of different digits used to represent numbers in a number system.</p>

      <h3>Common number systems</h3>
      <ul>
        <li><strong>Binary:</strong> Base 2, uses 0 and 1.</li>
        <li><strong>Octal:</strong> Base 8, uses digits 0 to 7.</li>
        <li><strong>Decimal:</strong> Base 10, uses digits 0 to 9.</li>
        <li><strong>Hexadecimal:</strong> Base 16, uses digits 0 to 9 and letters A to F.</li>
      </ul>

      <h3>Example</h3>
      <p>Convert 1011 in base 2 to base 10.</p>
      <p>Multiply each digit by its place value:</p>
      <p>1 × 2³ + 0 × 2² + 1 × 2¹ + 1 × 2⁰</p>
      <p>= 8 + 0 + 2 + 1</p>
      <p><strong>= 11 in base 10.</strong></p>

      <div class="key-point">
        <strong>JAMB tip:</strong> Remember that the rightmost digit has place value zero.
      </div>
    `,

    "Indices": `
      <h2>1. Meaning of Indices</h2>
      <p>Indices are powers or exponents. They show how many times a number is multiplied by itself.</p>

      <h3>Example</h3>
      <p>2³ = 2 × 2 × 2 = 8.</p>

      <h3>Laws of indices</h3>
      <ul>
        <li>aᵐ × aⁿ = aᵐ⁺ⁿ</li>
        <li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</li>
        <li>(aᵐ)ⁿ = aᵐⁿ</li>
        <li>a⁰ = 1, where a is not zero.</li>
        <li>a⁻ⁿ = 1/aⁿ</li>
      </ul>

      <h3>Worked example</h3>
      <p>Simplify 2³ × 2².</p>
      <p>= 2³⁺²</p>
      <p>= 2⁵</p>
      <p><strong>= 32.</strong></p>

      <div class="key-point">
        <strong>JAMB tip:</strong> When multiplying powers with the same base, add their indices.
      </div>
    `,

    "Cell Structure": `
      <h2>1. Introduction to the Cell</h2>
      <p>The cell is the basic structural and functional unit of life.</p>

      <h3>Types of cells</h3>
      <ul>
        <li>Plant cells</li>
        <li>Animal cells</li>
        <li>Prokaryotic cells</li>
        <li>Eukaryotic cells</li>
      </ul>

      <h3>Important cell organelles</h3>
      <ul>
        <li><strong>Nucleus:</strong> Controls the activities of the cell.</li>
        <li><strong>Cell membrane:</strong> Controls substances entering and leaving the cell.</li>
        <li><strong>Cytoplasm:</strong> Where many cell activities take place.</li>
        <li><strong>Mitochondrion:</strong> Releases energy during aerobic respiration.</li>
        <li><strong>Ribosome:</strong> Site of protein synthesis.</li>
        <li><strong>Chloroplast:</strong> Site of photosynthesis in green plants.</li>
        <li><strong>Cell wall:</strong> Provides support in plant cells.</li>
      </ul>

      <div class="key-point">
        <strong>JAMB tip:</strong> The nucleus contains genetic material and helps control cell activities.
      </div>
    `,

    "Motion": `
      <h2>1. Meaning of Motion</h2>
      <p>Motion is the change in position of an object with time relative to a reference point.</p>

      <h3>Types of motion</h3>
      <ul>
        <li>Linear motion</li>
        <li>Circular motion</li>
        <li>Rotational motion</li>
        <li>Oscillatory motion</li>
      </ul>

      <h3>Speed</h3>
      <p>Speed is the distance travelled per unit time.</p>
      <p><strong>Speed = Distance ÷ Time</strong></p>

      <h3>Velocity</h3>
      <p>Velocity is displacement per unit time in a specified direction.</p>

      <h3>Acceleration</h3>
      <p>Acceleration is the rate of change of velocity with time.</p>

      <div class="key-point">
        <strong>JAMB tip:</strong> Speed is a scalar quantity, while velocity is a vector quantity.
      </div>
    `,

    "Atomic Structure": `
      <h2>1. The Atom</h2>
      <p>An atom is the smallest particle of an element that can take part in a chemical reaction.</p>

      <h3>Subatomic particles</h3>
      <ul>
        <li><strong>Proton:</strong> Positively charged.</li>
        <li><strong>Neutron:</strong> Has no electrical charge.</li>
        <li><strong>Electron:</strong> Negatively charged.</li>
      </ul>

      <h3>Important terms</h3>
      <p><strong>Atomic number:</strong> The number of protons in an atom.</p>
      <p><strong>Mass number:</strong> The total number of protons and neutrons.</p>

      <h3>Worked example</h3>
      <p>An atom has 11 protons and 12 neutrons.</p>
      <p>Mass number = 11 + 12</p>
      <p><strong>Mass number = 23.</strong></p>

      <div class="key-point">
        <strong>JAMB tip:</strong> In a neutral atom, the number of protons equals the number of electrons.
      </div>
    `,

    "Characteristics of Living Things": `
      <h2>1. Living Things</h2>
      <p>Living things are organisms that carry out life processes.</p>

      <h3>Characteristics of living things</h3>
      <ul>
        <li><strong>Movement:</strong> Ability to change position or move body parts.</li>
        <li><strong>Respiration:</strong> Release of energy from food.</li>
        <li><strong>Sensitivity:</strong> Ability to respond to changes in the environment.</li>
        <li><strong>Growth:</strong> Permanent increase in size and dry mass.</li>
        <li><strong>Reproduction:</strong> Production of offspring.</li>
        <li><strong>Excretion:</strong> Removal of metabolic waste products.</li>
        <li><strong>Nutrition:</strong> Taking in and using nutrients.</li>
      </ul>

      <div class="key-point">
        <strong>Remember:</strong> The characteristics are commonly remembered using the word MRS GREN.
      </div>
    `
  };

  /* =========================================
     SAMPLE QUESTIONS
     ========================================= */

  const QUESTION_BANK = {
    "Number Bases": [
      {
        question: "What is the decimal equivalent of 101 in base 2?",
        options: ["3", "4", "5", "6"],
        answer: 2,
        explanation: "1 × 2² + 0 × 2¹ + 1 × 2⁰ = 4 + 0 + 1 = 5."
      },
      {
        question: "Which digits are used in the binary number system?",
        options: ["0 and 1", "1 and 2", "0 to 7", "0 to 9"],
        answer: 0,
        explanation: "Binary is base 2, so it uses only 0 and 1."
      }
    ],

    "Indices": [
      {
        question: "Evaluate 2³.",
        options: ["6", "8", "9", "12"],
        answer: 1,
        explanation: "2³ = 2 × 2 × 2 = 8."
      },
      {
        question: "Simplify 3² × 3³.",
        options: ["3⁵", "3⁶", "3¹", "3⁹"],
        answer: 0,
        explanation: "When multiplying powers with the same base, add the indices: 2 + 3 = 5."
      }
    ],

    "Cell Structure": [
      {
        question: "What is the basic structural and functional unit of life?",
        options: ["Tissue", "Organ", "Cell", "System"],
        answer: 2,
        explanation: "The cell is the basic structural and functional unit of life."
      },
      {
        question: "Which organelle controls the activities of the cell?",
        options: ["Ribosome", "Nucleus", "Vacuole", "Cell wall"],
        answer: 1,
        explanation: "The nucleus contains genetic material and helps control cell activities."
      }
    ],

    "Motion": [
      {
        question: "What is the SI unit of speed?",
        options: ["Metre", "Second", "Metre per second", "Kilogram"],
        answer: 2,
        explanation: "Speed is measured in metres per second (m/s)."
      }
    ],

    "Atomic Structure": [
      {
        question: "Which subatomic particle has a negative charge?",
        options: ["Proton", "Neutron", "Electron", "Nucleus"],
        answer: 2,
        explanation: "An electron carries a negative electrical charge."
      }
    ],

    "Characteristics of Living Things": [
      {
        question: "Which process involves the removal of metabolic waste?",
        options: ["Nutrition", "Excretion", "Growth", "Reproduction"],
        answer: 1,
        explanation: "Excretion is the removal of metabolic waste products."
      }
    ]
  };

  /* =========================================
     APPLICATION STATE
     ========================================= */

  let currentSubject = null;
  let currentTopic = null;
  let currentQuestions = [];
  let currentQuestionIndex = 0;
  let currentScore = 0;
  let selectedAnswer = null;

  let cbtQuestions = [];
  let cbtIndex = 0;
  let cbtScore = 0;
  let cbtTimer = null;
  let cbtSeconds = 0;

  let savedData = {};

  try {
    savedData = JSON.parse(localStorage.getItem("j400_data")) || {};
  } catch (error) {
    savedData = {};
  }

  const state = {
    points: Number(savedData.points) || 0,
    passed: Array.isArray(savedData.passed) ? savedData.passed : [],
    streak: Number(savedData.streak) || 0,
    level: Number(savedData.level) || 1
  };

  function saveData() {
    try {
      localStorage.setItem("j400_data", JSON.stringify(state));
    } catch (error) {
      console.warn("Progress could not be saved.");
    }
  }

  /* =========================================
     SCREEN NAVIGATION
     ========================================= */

  function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
      screen.classList.remove("active");
    });

    const target = $(screenId);

    if (target) {
      target.classList.add("active");
    }
  }

  function showView(viewId) {
    document.querySelectorAll(".view").forEach(view => {
      view.classList.remove("active");
    });

    const target = $(viewId);

    if (target) {
      target.classList.add("active");
    }

    const sidebar = $("sidebar");

    if (sidebar) {
      sidebar.classList.remove("open");
    }
  }

  /* =========================================
     START BUTTON
     ========================================= */

  const startButton = $("start-btn");

  if (startButton) {
    startButton.addEventListener("click", function () {
      showScreen("app");
      showView("dashboard-view");
      renderSubjects();
      updateDashboard();
      renderRanking();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  /* =========================================
     SIDEBAR SUBJECTS
     ========================================= */

  function renderSubjects() {
    const container = $("subject-list");

    if (!container) return;

    container.innerHTML = "";

    SUBJECTS.forEach(subject => {
      const button = document.createElement("button");

      button.type = "button";
      button.innerHTML = `${subject.icon} ${subject.name}`;

      button.addEventListener("click", function () {
        openSubject(subject.name);
      });

      container.appendChild(button);
    });
  }

  function openSubject(subjectName) {
    const subject = SUBJECTS.find(item => item.name === subjectName);

    if (!subject) return;

    currentSubject = subject;

    $("subject-title").textContent = subject.name;
    $("subject-description").textContent = subject.description;

    $("topic-list-container").classList.remove("hidden");
    $("lesson-container").classList.add("hidden");
    $("topic-test-container").classList.add("hidden");

    const grid = $("topics-grid");

    grid.innerHTML = "";

    subject.topics.forEach((topic, index) => {
      const card = document.createElement("button");

      card.type = "button";
      card.className = "topic-card";

      const completed = state.passed.includes(
        subject.name + "::" + topic
      );

      if (completed) {
        card.classList.add("completed");
      }

      card.innerHTML = `
        <h3>${index + 1}. ${topic}</h3>
        <p>${completed ? "✓ Passed" : "Open topic to study"}</p>
      `;

      card.addEventListener("click", function () {
        openLesson(topic);
      });

      grid.appendChild(card);
    });

    showView("study-view");
  }

  /* =========================================
     LESSON SYSTEM
     ========================================= */

  function openLesson(topic) {
    if (!currentSubject) return;

    currentTopic = topic;

    $("topic-list-container").classList.add("hidden");
    $("lesson-container").classList.remove("hidden");
    $("topic-test-container").classList.add("hidden");

    $("lesson-title").textContent = topic;

    const lesson = LESSONS[topic];

    if (lesson) {
      $("lesson-content").innerHTML = lesson;
    } else {
      $("lesson-content").innerHTML = `
        <h2>Introduction to ${topic}</h2>
        <p>This topic is part of the ${currentSubject.name} JAMB study syllabus.</p>
        <p>Use this section to build your understanding of the topic, learn important definitions, study worked examples and practise examination questions.</p>
        <div class="key-point">
          <strong>Study objective:</strong>
          Understand the basic principles of ${topic} before attempting JAMB-level questions.
        </div>
        <p>A complete lesson for this topic will be added as the study materials are developed.</p>
      `;
    }
  }

  $("back-dashboard").addEventListener("click", function () {
    showView("dashboard-view");
    updateDashboard();
  });

  $("back-to-topics").addEventListener("click", function () {
    if (currentSubject) {
      openSubject(currentSubject.name);
    }
  });

  $("understand-btn").addEventListener("click", function () {
    if (!currentTopic || !currentSubject) return;

    startTopicTest();
  });

  $("dont-understand-btn").addEventListener("click", function () {
    alert("Keep studying! Review the lesson again and take your time.");
  });

  /* =========================================
     TOPIC TEST
     ========================================= */

  function startTopicTest() {
    $("topic-list-container").classList.add("hidden");
    $("lesson-container").classList.add("hidden");
    $("topic-test-container").classList.remove("hidden");

    currentQuestions = QUESTION_BANK[currentTopic] || [
      {
        question: `Which subject contains the topic ${currentTopic}?`,
        options: [
          currentSubject.name,
          "Music",
          "History",
          "Art"
        ],
        answer: 0,
        explanation: `${currentTopic} is listed under ${currentSubject.name}.`
      }
    ];

    currentQuestionIndex = 0;
    currentScore = 0;
    selectedAnswer = null;

    showTopicQuestion();
  }

  function showTopicQuestion() {
    const question = currentQuestions[currentQuestionIndex];

    selectedAnswer = null;

    $("topic-question-number").textContent =
      `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

    $("topic-question-score").textContent =
      `Score: ${currentScore}`;

    $("topic-question").textContent = question.question;

    $("topic-feedback").textContent = "";
    $("topic-next").disabled = true;

    $("topic-next").textContent =
      currentQuestionIndex === currentQuestions.length - 1
        ? "Finish Test"
        : "Next Question →";

    $("topic-quiz-progress").style.width =
      ((currentQuestionIndex / currentQuestions.length) * 100) + "%";

    const optionsContainer = $("topic-options");
    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "quiz-option";
      button.textContent =
        String.fromCharCode(65 + index) + ". " + option;

      button.addEventListener("click", function () {
        selectTopicAnswer(index);
      });

      optionsContainer.appendChild(button);
    });
  }

  function selectTopicAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    const question = currentQuestions[currentQuestionIndex];
    const buttons = $("topic-options").querySelectorAll("button");

    buttons.forEach((button, buttonIndex) => {
      button.disabled = true;

      if (buttonIndex === question.answer) {
        button.classList.add("correct");
      }

      if (
        buttonIndex === index &&
        index !== question.answer
      ) {
        button.classList.add("wrong");
      }
    });

    if (index === question.answer) {
      currentScore++;

      $("topic-feedback").textContent =
        "✓ Correct! " + question.explanation;
    } else {
      $("topic-feedback").textContent =
        "✗ Not quite. " + question.explanation;
    }

    $("topic-question-score").textContent =
      `Score: ${currentScore}`;

    $("topic-next").disabled = false;
  }

  $("topi
