// Predefined syllabus per subject
const syllabus = {
  ruby: ["Introduction", "Classes & Objects", "Inheritance", "Modules"],
  xml: ["Basics", "DTD", "Schema", "XSLT"],
  react: ["Components", "Props & State", "Lifecycle", "Hooks"]
};

// Load DOM elements
const subjectSelect = document.getElementById("subject");
const todoList = document.getElementById("todoList");
const newTaskInput = document.getElementById("newTask");
const addTaskBtn = document.getElementById("addTaskBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

// --- FUNCTIONS --- //

// Save tasks to localStorage
function saveTasks(subject, tasks) {
  localStorage.setItem(subject, JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks(subject) {
  return JSON.parse(localStorage.getItem(subject)) || [];
}

// Render tasks
function renderTasks(subject) {
  const tasks = loadTasks(subject);
  todoList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onchange = () => {
      task.done = checkbox.checked;
      saveTasks(subject, tasks);
      renderTasks(subject);
    };

    const label = document.createElement("label");
    label.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks(subject, tasks);
      renderTasks(subject);
    };

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });

  updateProgress(tasks);
}

// Update progress bar
function updateProgress(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  const percent = total === 0 ? 0 : (completed / total) * 100;

  progressBar.value = percent;
  progressText.textContent = `${completed} / ${total} tasks completed`;
}

// Add new task
addTaskBtn.addEventListener("click", () => {
  const subject = subjectSelect.value;
  const taskText = newTaskInput.value.trim();

  if (taskText) {
    const tasks = loadTasks(subject);
    tasks.push({ text: taskText, done: false });
    saveTasks(subject, tasks);
    renderTasks(subject);
    newTaskInput.value = "";
  }
});

// When subject changes
subjectSelect.addEventListener("change", () => {
  const subject = subjectSelect.value;
  let tasks = loadTasks(subject);

  // If no saved tasks, load default syllabus
  if (tasks.length === 0 && syllabus[subject]) {
    tasks = syllabus[subject].map(topic => ({ text: topic, done: false }));
    saveTasks(subject, tasks);
  }
  renderTasks(subject);
});

// Initialize page
window.onload = () => {
  subjectSelect.value = "ruby";
  if (loadTasks("ruby").length === 0) {
    saveTasks("ruby", syllabus["ruby"].map(t => ({ text: t, done: false })));
  }
  renderTasks("ruby");
};

// --- Exam Reminder --- //
const examDateSpan = document.getElementById("examDate");
const examDateInput = document.getElementById("examDateInput");
const setReminderBtn = document.getElementById("setReminderBtn");
const reminderMessage = document.getElementById("reminderMessage");

setReminderBtn.addEventListener("click", function () {
  const examDate = examDateInput.value;
  if (!examDate) {
    alert("⚠️ Please select an exam date!");
  } else {
    const today = new Date();
    const examDay = new Date(examDate);
    const diffTime = examDay - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // ✅ Success alert
    alert("✅ Reminder set successfully for " + examDate);

    reminderMessage.style.display = "block";
    reminderMessage.textContent =
      "📅 Your " + subject.value.toUpperCase() + " exam is in " + diffDays + " days (" + examDate + ")";
  }
});
