
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);

  const subjects = [
    "Use of English",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Agricultural Science",
    "Geography",
    "Computer Studies"
  ];

  // Prevent a missing HTML element from silently breaking the app.
  const startButton = $("start-btn");
  const intro = $("intro-screen");
  const app = $("app");

  if (!startButton || !intro || !app) {
    console.error("J400+: Required start-screen elements are missing.");
    return;
  }

  // START LEARNING BUTTON
  startButton.addEventListener("click", () => {
    intro.classList.remove("active");
    app.classList.add("active");

    renderLearningAI();
    renderSubjectButtons();
  });

  // Add Learning AI to the existing sidebar.
  function renderSubjectButtons() {
    const sidebar = $("sidebar");
    if (!sidebar) return;

    if (!$("learning-ai-link")) {
      const button = document.createElement("button");
      button.id = "learning-ai-link";
      button.className = "side-link";
      button.type = "button";
      button.textContent = "🤖 LEARNING AI";

      const heading = [...sidebar.querySelectorAll("*")]
        .find(el => el.children.length === 0 &&
          el.textContent.trim() === "STUDY");

      if (heading) {
        heading.insertAdjacentElement("afterend", button);
      } else {
        sidebar.prepend(button);
      }

      button.addEventListener("click", openLearningAI);
    }

    // Keep the original subject buttons available.
    const subjectList = $("subject-list");
    if (subjectList && !subjectList.children.length) {
      subjects.forEach(subject => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = subject;
        btn.addEventListener("click", () => {
          openLearningAI();
          const select = $("ai-subject");
          if (select) {
            select.value = subject;
            showTopics(subject);
          }
        });
        li.appendChild(btn);
        subjectList.appendChild(li);
      });
    }
  }

  // Create the Learning AI screen inside the existing main content.
  function renderLearningAI() {
    if ($("learning-ai-view")) return;

    const main = document.querySelector(".main-content");
    if (!main) return;

    const section = document.createElement("section");
    section.id = "learning-ai-view";
    section.className = "view";

    section.innerHTML = `
      <div style="max-width:900px;margin:auto">
        <div style="margin-bottom:22px">
          <p class="eyebrow">YOUR PERSONAL JAMB TUTOR</p>
          <h1>🤖 Learning AI</h1>
          <p>Learn important JAMB topics, ask questions and practise.</p>
        </div>

        <div class="content-card" style="margin-bottom:18px">
          <label for="ai-subject"><strong>Choose your subject</strong></label>
          <select id="ai-subject"
            style="display:block;width:100%;padding:14px;margin-top:10px;border:1px solid #ddd;border-radius:10px">
            <option value="">Select a subject</option>
            ${subjects.map(s =>
              `<option value="${s}">${s}</option>`
            ).join("")}
          </select>

          <div id="ai-topics" style="margin-top:18px"></div>
        </div>

        <div class="content-card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:15px">
            <div style="font-size:28px">🎓</div>
            <div>
              <h2 style="margin:0">J400+ Tutor</h2>
              <small>JAMB-focused learning assistant</small>
            </div>
          </div>

          <div id="ai-chat"
            style="height:340px;overflow-y:auto;padding:12px;background:#f5f7fb;border-radius:12px;margin-bottom:14px">
            <div style="background:white;padding:13px;border-radius:12px;margin-bottom:10px">
              Welcome to J400+ Learning AI! Select a subject and topic, or ask me a JAMB question.
            </div>
          </div>

          <form id="ai-form" style="display:flex;gap:8px">
            <input id="ai-message"
              type="text"
              placeholder="Ask your JAMB tutor..."
              autocomplete="off"
              style="flex:1;min-width:0;padding:14px;border:1px solid #ddd;border-radius:10px">
            <button type="submit"
              style="padding:12px 18px;background:#1261d6;color:white;border:0;border-radius:10px">
              Send
            </button>
          </form>

          <p id="ai-status" style="font-size:12px;color:#777;margin-top:10px">
            Choose a subject to begin.
          </p>
        </div>
      </div>
    `;

    main.appendChild(section);

    $("ai-subject").addEventListener("change", e => {
      showTopics(e.target.value);
    });

    $("ai-form").addEventListener("submit", sendMessage);
  }

  function openLearningAI() {
    document.querySelectorAll(".view").forEach(view => {
      view.classList.remove("active");
    });

    $("learning-ai-view").classList.add("active");

    document.querySelectorAll(".side-link").forEach(button => {
      button.classList.remove("active");
    });

    $("learning-ai-link").classList.add("active");

    if ($("sidebar")) $("sidebar").classList.remove("open");
  }

  // Initial topic guide. The complete official syllabus can be
  // added progressively without changing the chat interface.
  const topicGuide = {
    "Use of English": [
      "Comprehension",
      "Lexis and Structure",
      "Oral English",
      "Sentence Interpretation",
      "Summary",
      "Parts of Speech"
    ],
    "Mathematics": [
      "Number Bases",
      "Fractions",
      "Indices",
      "Logarithms",
      "Sets",
      "Algebra",
      "Equations",
      "Inequalities",
      "Geometry",
      "Trigonometry",
      "Statistics",
      "Probability"
    ],
    "Physics": [
      "Measurements and Units",
      "Scalars and Vectors",
      "Motion",
      "Force",
      "Work, Energy and Power",
      "Heat",
      "Waves",
      "Light",
      "Electricity",
      "Magnetism"
    ],
    "Chemistry": [
      "Atomic Structure",
      "Periodic Table",
      "Chemical Bonding",
      "Chemical Reactions",
      "Mole Concept",
      "Acids, Bases and Salts",
      "Organic Chemistry",
      "Electrolysis"
    ],
    "Biology": [
      "Characteristics of Living Things",
      "Cell Structure",
      "Nutrition",
      "Transport Systems",
      "Respiration",
      "Excretion",
      "Reproduction",
      "Ecology",
      "Genetics",
      "Evolution"
    ],
    "Agricultural Science": [
      "Agricultural Ecology",
      "Soil Science",
      "Farm Management",
      "Crop Production",
      "Animal Production",
      "Agricultural Economics"
    ],
    "Geography": [
      "The Earth",
      "Weather and Climate",
      "Rocks",
      "Landforms",
      "Population",
      "Map Reading"
    ],
    "Computer Studies": [
      "Introduction to Computers",
      "Computer Hardware",
      "Computer Software",
      "Data Processing",
      "Computer Networks",
      "Internet"
    ]
  };

  function showTopics(subject) {
    const container = $("ai-topics");
    if (!container) return;

    if (!subject) {
      container.innerHTML = "";
      return;
    }

    const topics = topicGuide[subject] || [];

    container.innerHTML = `
      <h3>Important ${subject} topics</h3>
      <p style="color:#777;font-size:13px">
        Select a topic to start your lesson.
      </p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:9px">
        ${topics.map(topic => `
          <button type="button"
            class="ai-topic-button"
            data-topic="${topic.replace(/"/g, "&quot;")}"
            style="padding:12px;text-align:left;border:1px solid #ddd;border-radius:9px;background:white">
            📘 ${topic}
          </button>
        `).join("")}
      </div>
    `;

    container.querySelectorAll(".ai-topic-button").forEach(button => {
      button.addEventListener("click", () => {
        const message =
          `Teach me ${button.dataset.topic} in ${subject} from beginner level to JAMB level. Explain step by step, give worked examples and test me.`;
        $("ai-message").value = message;
        sendMessage(new Event("submit"));
      });
    });
  }

  function addChatMessage(message, type) {
    const chat = $("ai-chat");
    const bubble = document.createElement("div");

    bubble.style.cssText = `
      padding:13px;
      border-radius:12px;
      margin-bottom:10px;
      white-space:pre-wrap;
      overflow-wrap:anywhere;
      background:${type === "user" ? "#dceaff" : "white"};
      margin-left:${type === "user" ? "35px" : "0"};
      margin-right:${type === "user" ? "0" : "35px"};
    `;

    bubble.textContent = message;
    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;
  }

  async function sendMessage(event) {
    event.preventDefault();

    const input = $("ai-message");
    const subject = $("ai-subject").value;
    const message = input.value.trim();

    if (!message) return;

    if (!subject) {
      $("ai-status").textContent = "Please select your JAMB subject first.";
      return;
    }

    addChatMessage(message, "user");
    input.value = "";

    $("ai-status").textContent = "Your tutor is preparing a response...";

    try {
      // This endpoint requires the secure AI backend to be installed.
      const response = await fetch("/api/learning-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          message
        })
      });

      if (!response.ok) {
        throw new Error("AI backend is not connected yet.");
      }

      const data = await response.json();

      if (!data.reply) {
        throw new Error("The tutor returned an empty response.");
      }

      addChatMessage(data.reply, "ai");
      $("ai-status").textContent = "Ready for your next question.";

    } catch (error) {
      addChatMessage(
        "Your Learning AI interface is ready, but its AI teaching service has not been connected yet. We need to add the secure backend before it can generate live ChatGPT-style lessons. Your message has not been lost if you still have it in the chat.",
        "ai"
      );

      $("ai-status").textContent = "AI backend connection required.";
      console.error(error);
    }
  }

  // Mobile sidebar
  const menu = $("menu-toggle");
  if (menu) {
    menu.addEventListener("click", () => {
      if ($("sidebar")) $("sidebar").classList.toggle("open");
    });
  }

  // Existing dashboard and CBT navigation
  document.querySelectorAll(".side-link[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      const page = button.dataset.page;

      if (page === "dashboard") {
        document.querySelectorAll(".view").forEach(v =>
          v.classList.remove("active")
        );
        if ($("dashboard-view")) $("dashboard-view").classList.add("active");
      }

      if (page === "cbt") {
        document.querySelectorAll(".view").forEach(v =>
          v.classList.remove("active")
        );
        if ($("cbt-view")) $("cbt-view").classList.add("active");
      }

      document.querySelectorAll(".side-link").forEach(b =>
        b.classList.remove("active")
      );
      button.classList.add("active");

      if ($("sidebar")) $("sidebar").classList.remove("open");
    });
  });

  console.log("J400+ started successfully.");
});
