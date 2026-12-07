
"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const $ = id => document.getElementById(id);

  const intro = $("intro-screen");
  const app = $("app");
  const startButton = $("start-btn");

  if (!intro || !app || !startButton) {
    console.error("J400+: Intro screen, app or start button missing.");
    return;
  }

  // SCREEN NAVIGATION
  function showScreen(screen) {
    intro.style.display = screen === "intro" ? "flex" : "none";
    app.style.display = screen === "app" ? "block" : "none";
  }

  function showView(id) {
    document.querySelectorAll(".view").forEach(view => {
      view.classList.remove("active");
      view.style.display = "none";
    });

    const selected = $(id);
    if (selected) {
      selected.classList.add("active");
      selected.style.display = "block";
    }

    if ($("sidebar")) $("sidebar").classList.remove("open");
  }

  // FORCE INTRO SCREEN ON FIRST LOAD
  showScreen("intro");

  // START BUTTON - DIRECT FIX
  startButton.onclick = function (event) {
    event.preventDefault();

    showScreen("app");
    showView("dashboard-view");

    renderSubjects();
    updateDashboard();
    renderRanking();
    renderLearningAI();

    console.log("J400+: Started successfully.");
  };

  // SUBJECTS
  const subjects = [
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

  const syllabus = {
    "Use of English": [
      "Comprehension", "Lexis and Structure", "Oral English",
      "Parts of Speech", "Sentence Interpretation", "Summary"
    ],
    Mathematics: [
      "Number Bases", "Fractions", "Indices", "Logarithms",
      "Sets", "Algebra", "Equations", "Inequalities",
      "Geometry", "Trigonometry", "Statistics", "Probability"
    ],
    Physics: [
      "Measurements and Units", "Scalars and Vectors",
      "Motion", "Force", "Work, Energy and Power",
      "Heat", "Waves", "Light", "Electricity", "Magnetism"
    ],
    Chemistry: [
      "Atomic Structure", "Periodic Table", "Chemical Bonding",
      "Chemical Reactions", "Mole Concept", "Acids and Bases",
      "Organic Chemistry", "Electrolysis"
    ],
    Biology: [
      "Characteristics of Living Things", "Cell Structure",
      "Nutrition", "Transport Systems", "Respiration",
      "Excretion", "Reproduction", "Ecology", "Genetics"
    ],
    "Agricultural Science": [
      "Agricultural Ecology", "Soil Science", "Crop Production",
      "Animal Production", "Farm Management"
    ],
    Geography: [
      "The Earth", "Weather and Climate", "Rocks",
      "Landforms", "Population", "Map Reading"
    ],
    "Computer Studies": [
      "Introduction to Computers", "Computer Hardware",
      "Computer Software", "Data Processing", "Computer Networks"
    ],
    "Further Mathematics": [
      "Matrices", "Calculus", "Vectors", "Probability",
      "Differentiation", "Integration"
    ]
  };

  const STORAGE_KEY = "j400_guest_v3";
  let saved = {};

  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    saved = {};
  }

  const state = {
    points: saved.points || 0,
    completed: saved.completed || [],
    streak: saved.streak || 0,
    lastStudyDate: saved.lastStudyDate || "",
    subject: "",
    topic: ""
  };

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      points: state.points,
      completed: state.completed,
      streak: state.streak,
      lastStudyDate: state.lastStudyDate
    }));
    updateDashboard();
  }

  function level() {
    return Math.floor(state.points / 100) + 1;
  }

  // SUBJECT SIDEBAR
  function renderSubjects() {
    const list = $("subject-list");
    if (!list) return;

    list.innerHTML = "";

    subjects.forEach(subject => {
      const li = document.createElement("li");
      const button = document.createElement("button");

      button.type = "button";
      button.textContent = subject.icon + " " + subject.name;

      button.onclick = () => openSubject(subject.name);

      li.appendChild(button);
      list.appendChild(li);
    });
  }

  // SUBJECT TOPICS
  function openSubject(name) {
    state.subject = name;
    showView("study-view");

    if ($("subject-title")) $("subject-title").textContent = name;
    if ($("subject-description")) {
      $("subject-description").textContent =
        "Choose a topic to begin studying.";
    }

    if ($("topic-list-container")) {
      $("topic-list-container").classList.remove("hidden");
    }
    if ($("lesson-container")) {
      $("lesson-container").classList.add("hidden");
    }
    if ($("topic-test-container")) {
      $("topic-test-container").classList.add("hidden");
    }

    const grid = $("topics-grid");
    if (!grid) return;

    grid.innerHTML = "";

    (syllabus[name] || []).forEach((topic, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "topic-card";
      button.textContent = (index + 1) + ". " + topic;

      button.onclick = () => openLesson(topic);
      grid.appendChild(button);
    });
  }

  // BASIC LESSON DISPLAY
  function openLesson(topic) {
    state.topic = topic;

    $("topic-list-container").classList.add("hidden");
    $("lesson-container").classList.remove("hidden");

    $("lesson-title").textContent = topic;
    $("lesson-content").innerHTML = `
      <h3>Introduction to ${topic}</h3>
      <p>Welcome to your ${state.subject} lesson.</p>
      <p>This topic is part of your JAMB preparation. Learning AI will provide detailed teaching, explanations and practice questions once its secure AI service is connected.</p>
      <div class="key-point">
        <strong>J400+ Study Tip:</strong>
        Understand the basic definitions, principles and examples before attempting questions.
      </div>
    `;

    recordStudyDay();
  }

  // UNDERSTANDING BUTTONS
  if ($("understand-btn")) {
    $("understand-btn").onclick = () => {
      $("lesson-container").classList.add("hidden");
      $("topic-test-container").classList.remove("hidden");
      $("topic-question").textContent =
        "Practice questions for " + state.topic +
        " will be provided by the Learning AI question service.";
      $("topic-options").innerHTML =
        "<p>Connect the question bank to start your assessment.</p>";
    };
  }

  if ($("dont-understand-btn")) {
    $("dont-understand-btn").onclick = () => {
      alert("Keep studying. Learning AI will help explain difficult concepts.");
    };
  }

  if ($("back-to-topics")) {
    $("back-to-topics").onclick = () => openSubject(state.subject);
  }

  if ($("back-dashboard")) {
    $("back-dashboard").onclick = () => showView("dashboard-view");
  }

  if ($("back-to-lesson")) {
    $("back-to-lesson").onclick = () => {
      $("topic-test-container").classList.add("hidden");
      $("lesson-container").classList.remove("hidden");
    };
  }

  // DASHBOARD
  function updateDashboard() {
    const passed = state.completed.length;

    if ($("header-points")) {
      $("header-points").textContent = state.points + " pts";
    }
    if ($("header-level")) {
      $("header-level").textContent = "Level " + level();
    }
    if ($("dashboard-points")) {
      $("dashboard-points").textContent = state.points;
    }
    if ($("dashboard-passed")) {
      $("dashboard-passed").textContent = passed;
    }
    if ($("dashboard-streak")) {
      $("dashboard-streak").textContent = state.streak;
    }
    if ($("dashboard-level")) {
      $("dashboard-level").textContent = level();
    }

    const percentage = Math.min(100, Math.round(
      passed / 100 * 100
    ));

    if ($("progress-bar")) {
      $("progress-bar").style.width = percentage + "%";
    }
    if ($("progress-percentage")) {
      $("progress-percentage").textContent =
        percentage + "% completed";
    }
  }

  function renderRanking() {
    const ranking = $("ranking-list");
    if (!ranking) return;

    ranking.innerHTML = `
      <div class="ranking-row">
        <span>1</span>
        <span>You</span>
        <span>${state.completed.length}</span>
        <span>${state.points}</span>
        <span>${level()}</span>
      </div>
    `;
  }

  function recordStudyDay() {
    const current = new Date().toISOString().slice(0, 10);

    if (state.lastStudyDate !== current) {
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
  }

  // LEARNING AI
  function renderLearningAI() {
    if ($("learning-ai-view")) return;

    const main = document.querySelector(".main-content");
    if (!main) return;

    const section = document.createElement("section");
    section.id = "learning-ai-view";
    section.className = "view";

    section.innerHTML = `
      <div class="page-heading">
        <div>
          <p class="eyebrow">YOUR PERSONAL JAMB TUTOR</p>
          <h1>🤖 LEARNING AI</h1>
          <p>Choose a subject and learn important JAMB topics.</p>
        </div>
      </div>

      <div class="content-card">
        <h2>Choose your subject</h2>
        <select id="ai-subject"
          style="width:100%;padding:14px;border-radius:10px;border:1px solid #ddd">
          <option value="">Select subject</option>
          ${subjects.map(s =>
            `<option value="${s.name}">${s.name}</option>`
          ).join("")}
        </select>

        <div id="ai-topics" style="margin-top:20px"></div>
      </div>

      <div class="content-card">
        <h2>🎓 J400+ Learning Tutor</h2>
        <div id="ai-chat"
          style="height:300px;overflow:auto;padding:12px;background:#f3f6fb;border-radius:12px;margin-bottom:12px">
          <p>Welcome! Select a subject and ask me what you want to learn.</p>
        </div>

        <form id="ai-form" style="display:flex;gap:8px">
          <input id="ai-message" placeholder="Ask your JAMB question..."
            style="min-width:0;flex:1;padding:13px;border:1px solid #ddd;border-radius:10px">
          <button type="submit" class="action-btn">Send</button>
        </form>
        <p id="ai-status">AI teaching service needs to be connected.</p>
      </div>
    `;

    main.appendChild(section);

    $("ai-subject").onchange = e => {
      const name = e.target.value;
      const box = $("ai-topics");

      box.innerHTML = "";

      (syllabus[name] || []).forEach(topic => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "topic-card";
        button.textContent = "📘 " + topic;
        button.style.margin = "5px";

        button.onclick = () => {
          $("ai-message").value =
            "Teach me " + topic + " in " + name +
            " from beginner level to JAMB level, with examples and practice questions.";
          $("ai-form").requestSubmit();
        };

        box.appendChild(button);
      });
    };

    $("ai-form").onsubmit = async e => {
      e.preventDefault();

      const subject = $("ai-subject").value;
      const input = $("ai-message");
      const message = input.value.trim();

      if (!subject) {
        $("ai-status").textContent = "Select a subject first.";
        return;
      }

      if (!message) return;

      addChat(message, "user");
      input.value = "";

      $("ai-status").textContent = "Connecting to Learning AI...";

      try {
        const response = await fetch("/api/learning-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject, message })
        });

        if (!response.ok) throw new Error("AI backend unavailable");

        const data = await response.json();
        if (!data.reply) throw new Error("No response received");

        addChat(data.reply, "ai");
        $("ai-status").textContent = "Ready for your next question.";

      } catch (error) {
        addChat(
          "The Learning AI interface is ready, but the secure AI service has not been connected yet. We need to set up the backend before I can generate live lessons.",
          "ai"
        );
        $("ai-status").textContent = "AI connection required.";
        console.error(error);
      }
    };
  }

  function addChat(message, type) {
    const chat = $("ai-chat");
    const bubble = document.createElement("div");

    bubble.style.cssText =
      "padding:12px;margin:8px 0;border-radius:10px;white-space:pre-wrap;background:" +
      (type === "user" ? "#dceaff" : "white");

    bubble.textContent = message;
    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;
  }

  // LEARNING AI SIDEBAR BUTTON
  const sidebar = $("sidebar");

  if (sidebar && !$("learning-ai-link")) {
    const button = document.createElement("button");
    button.id = "learning-ai-link";
    button.className = "side-link";
    button.type = "button";
    button.textContent = "🤖 LEARNING AI";
    button.style.cssText =
      "display:block;width:100%;text-align:left;padding:13px;cursor:pointer";

    const heading = [...sidebar.querySelectorAll("*")].find(el =>
      el.children.length === 0 &&
      el.textContent.trim() === "STUDY"
    );

    if (heading) {
      heading.insertAdjacentElement("afterend", button);
    } else {
      sidebar.prepend(button);
    }

    button.onclick = () => {
      if (!$("learning-ai-view")) renderLearningAI();
      showView("learning-ai-view");
    };
  }

  // CBT AND DASHBOARD SIDEBAR
  document.querySelectorAll(".side-link[data-page]").forEach(button => {
    button.onclick = () => {
      if (button.dataset.page === "dashboard") {
        showView("dashboard-view");
        updateDashboard();
        renderRanking();
      }

      if (button.dataset.page === "cbt") {
        showView("cbt-view");
      }
    };
  });

  // MOBILE MENU
  if ($("menu-toggle")) {
    $("menu-toggle").onclick = () => {
      if ($("sidebar")) $("sidebar").classList.toggle("open");
    };
  }

  updateDashboard();
  renderRanking();

  console.log("J400+ application loaded.");
});
