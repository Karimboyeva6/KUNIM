// KUNIM — asosiy JavaScript

const getData = (key, fallback) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch {
        return fallback;
    }
};

let tasks = getData("kunimTasks", []);
let goals = getData("kunimGoals", []);

// Sana
const today = new Date();

document.getElementById("todayDate").textContent =
    today.toLocaleDateString("uz-UZ", {
        day: "numeric",
        month: "long",
        weekday: "long"
    });

// Vazifalar
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("kunimTasks", JSON.stringify(tasks));
    showTasks();
}

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const item = document.createElement("div");
        item.className = "task-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {
            tasks[index].done = checkbox.checked;
            saveTasks();
        });

        const name = document.createElement("span");
        name.textContent = task.name;
        if (task.done) name.classList.add("completed");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "✕";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
        });

        item.append(checkbox, name, deleteButton);
        taskList.appendChild(item);
    });

    updateProgress();
    updateHomeTasks();
}
function updateHomeTasks() {
    const homeList = document.getElementById("homeTaskList");
    const homeSummary = document.getElementById("homeTaskSummary");

    homeList.innerHTML = "";

    tasks.forEach(task => {
        const item = document.createElement("p");
        item.textContent = (task.done ? "✅ " : "⬜ ") + task.name;
        homeList.appendChild(item);
    });

    const done = tasks.filter(task => task.done).length;

    homeSummary.textContent =
        `${done} ta bajarildi / ${tasks.length} ta vazifa`;
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = taskInput.value.trim();
    if (!name) return;

    tasks.push({
        name: name,
        done: false
    });

    taskInput.value = "";
    saveTasks();
});

// Bajarilish foizi
function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.done).length;

    const percent = total === 0
        ? 0
        : Math.round(completed / total * 100);

    document.getElementById("progressPercent").textContent =
        percent + "%";

    document.getElementById("progressText").textContent =
        `${completed} / ${total} bajarildi`;

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("progressCircle").style.background =
        `conic-gradient(#73528c ${percent}%, #e8d6e5 ${percent}%)`;
}

// Maqsadlar
const goalForm = document.getElementById("goalForm");
const goalInput = document.getElementById("goalInput");
const goalList = document.getElementById("goalList");

function saveGoals() {
    localStorage.setItem("kunimGoals", JSON.stringify(goals));
    showGoals();
}

function showGoals() {
    goalList.innerHTML = "";

    goals.forEach((goal, index) => {
        const item = document.createElement("div");
        item.className = "goal-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.done;

        checkbox.addEventListener("change", () => {
            goals[index].done = checkbox.checked;
            saveGoals();
        });

        const name = document.createElement("span");
        name.textContent = goal.name;

        if (goal.done) name.classList.add("completed");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "✕";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            goals.splice(index, 1);
            saveGoals();
        });

        item.append(checkbox, name, deleteButton);
        goalList.appendChild(item);
    });
}

goalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = goalInput.value.trim();
    if (!name) return;

    goals.push({
        name: name,
        done: false
    });

    goalInput.value = "";
    saveGoals();
});

// Kundalik
const diaryInput = document.getElementById("diaryInput");
const diaryStatus = document.getElementById("diaryStatus");

const diaryKey = "kunimDiary_" +
    today.toISOString().slice(0, 10);

diaryInput.value = localStorage.getItem(diaryKey) || "";

document.getElementById("saveDiary").addEventListener("click", () => {
    localStorage.setItem(diaryKey, diaryInput.value);
    diaryStatus.textContent = "Kundalik saqlandi! ♡";
});

// Qur'on o'qish rejasi
const quranInput = document.getElementById("quranInput");
const quranStatus = document.getElementById("quranStatus");

const quranKey = "kunimQuran_" +
    today.toISOString().slice(0, 10);

quranInput.value = localStorage.getItem(quranKey) || "";

const quranProgress = document.getElementById("quranProgress");
const quranReminder = document.getElementById("quranReminder");
const quranReminderTime = document.getElementById("quranReminderTime");

// Oldingi ma'lumotlarni yuklash
quranProgress.value = localStorage.getItem("quranProgress") || "";
quranReminder.value = localStorage.getItem("quranReminder") || "";
quranReminderTime.value = localStorage.getItem("quranReminderTime") || "";

document.getElementById("saveQuran").addEventListener("click", () => {
    localStorage.setItem("quranKey", quranInput.value);
    localStorage.setItem("quranProgress", quranProgress.value);
    localStorage.setItem("quranReminder", quranReminder.value);
    localStorage.setItem("quranReminderTime", quranReminderTime.value);

    quranStatus.textContent = "Ma'lumotlar saqlandi! ♡";
});

// Eslatma

// Boshlang'ich ko'rinish
showTasks();
showGoals();
// KUNIM — alohida sahifalar

const pageLinks = document.querySelectorAll(".mobile-nav a");

const summarySection = document.querySelector(".summary");
const middleSection = document.querySelector(".middle");
const bottomSection = document.querySelector(".bottom");
const quranSection = document.getElementById("quran");
const profileSection = document.getElementById("profile");

const middleCards = [
    document.getElementById("tasks"),
    document.getElementById("prayer")
];

const bottomCards = [
    document.getElementById("diary"),
    document.getElementById("goals"),
    document.getElementById("reminder")
];

function showPage(page) {
    document.querySelector("main").classList.toggle(
    "single-page",
    page !== "home"
);

    summarySection.style.display = "none";
    middleSection.style.display = "none";
    bottomSection.style.display = "none";
    quranSection.style.display = "none";
    document.querySelectorAll(
    ".today-plan, .habit-card, .focus-card, .calendar-card, .motivation-card, .upcoming-card"
).forEach(card => card.style.display = "none");
    document.querySelector(".top").style.display = "none";
    profileSection.style.display = "none";
    document.querySelector(".today-plan").style.display = "none";

    middleCards.forEach(card => card.style.display = "none");
    bottomCards.forEach(card => card.style.display = "none");

    if (page === "home") {
        summarySection.style.display = "";
        document.querySelector(".top").style.display = "";
        middleSection.style.display = "";
        bottomSection.style.display = "";
        quranSection.style.display = "";
        document.querySelector(".today-plan").style.display = "";
        document.querySelectorAll(
    ".today-plan, .habit-card, .focus-card, .calendar-card, .motivation-card, .upcoming-card"
).forEach(card => card.style.display = "");
    }

    else if (page === "tasks" || page === "prayer") {
        middleSection.style.display = "block";
        document.getElementById(page).style.display = "block";
    }

    else if (["diary", "goals", "reminder"].includes(page)) {
        bottomSection.style.display = "block";
        document.getElementById(page).style.display = "block";
    }

    else if (page === "quran") {
        quranSection.style.display = "block";
    }
    else if (page === "calendar") {
    document.getElementById("calendar").style.display = "block";
}
else if (page === "profile") {
    profileSection.style.display = "block";
    document.querySelectorAll(
    ".today-plan, .habit-card, .focus-card, .calendar-card, .motivation-card, .upcoming-card"
).forEach(card => card.style.display = "none");
    document.querySelector(".top").style.display = "none";
}
}


pageLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const page = this.getAttribute("href").substring(1);

        showPage(page);

        if (page === "calendar" || page === "tasks") {
    document.getElementById(page).scrollIntoView({ behavior: "smooth" });
} else {
    window.scrollTo(0, 0);
}

    });
});

showPage("home");
// Eslatmalarni saqlash
let myReminders = JSON.parse(localStorage.getItem("myReminders")) || [];

function showReminders() {
    const list = document.getElementById("reminderList");
    list.innerHTML = "";

    myReminders.forEach((item, index) => {
        list.innerHTML += `
            <div class="reminder-item">
                <p>⏰ ${item.time} — ${item.text}</p>
                <button onclick="deleteReminder(${index})">O‘chirish</button>
            </div>
        `;
    });
    showUpcomingReminders();
}

document.getElementById("newReminder").addEventListener("click", () => {
    const text = document.getElementById("reminderText").value.trim();
    const time = document.getElementById("reminderTime").value;

    if (!text || !time) {
        alert("Eslatma va vaqtni kiriting!");
        return;
    }

    myReminders.push({ text, time });

    localStorage.setItem("myReminders", JSON.stringify(myReminders));

    document.getElementById("reminderText").value = "";
    document.getElementById("reminderTime").value = "";

    showReminders();
});

function deleteReminder(index) {
    myReminders.splice(index, 1);
    localStorage.setItem("myReminders", JSON.stringify(myReminders));
    showReminders();
}
// Bosh sahifadagi yaqin eslatmalar
function showUpcomingReminders() {
    const box = document.getElementById("upcomingReminders");

    box.innerHTML = "";

    if (myReminders.length === 0) {
        box.textContent = "Hozircha yaqin eslatmalar yo‘q.";
        return;
    }

    const sorted = [...myReminders].sort((a, b) =>
        a.time.localeCompare(b.time)
    );

    sorted.slice(0, 3).forEach(item => {
        const p = document.createElement("p");
        p.textContent = "🔔 " + item.text + " — " + item.time;
        box.appendChild(p);
    });
}

showReminders();
// Bildirishnomaga ruxsat so‘rash
document.getElementById("newReminder").addEventListener("click", () => {
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }
});

// Eslatma vaqtini tekshirish
setInterval(() => {
    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    const today = now.toLocaleDateString();

    myReminders.forEach(item => {
        if (
            item.time === currentTime &&
            item.notifiedDate !== today &&
            Notification.permission === "granted"
        ) {
            new Notification("KUNIM — Eslatma 🔔", {
                body: item.text
            });
            showToast(item.text);
            playAlarm();

            item.notifiedDate = today;
            localStorage.setItem(
                "myReminders",
                JSON.stringify(myReminders)
            );
        }
    });
    // Qur'on o'qish eslatmasi
const quranTime = localStorage.getItem("quranReminderTime");
const quranText = localStorage.getItem("quranReminder");
const quranNotified = localStorage.getItem("quranReminderNotifiedDate");

if (
    quranTime === currentTime &&
    quranText &&
    quranNotified !== today
) {
    showToast("Qur'on o'qish vaqti: " + quranText);
    playAlarm();

    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("KUNIM — Qur'on eslatmasi 📖", {
            body: quranText
        });
    }

    localStorage.setItem("quranReminderNotifiedDate", today);
}
}, 15000);
// Tepadan chiqadigan eslatma
function showToast(message) {
    let toast = document.getElementById("kunimToast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "kunimToast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = "🔔 " + message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 5000);
}
// KUNIM signal ovozi
function playAlarm() {
    const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
    );
    audio.play();
}
// Namoz vaqtlarini saqlash
const prayerNames = ["bomdod", "peshin", "asr", "shom", "xufton"];

prayerNames.forEach(name => {
    const input = document.getElementById(name);

    input.value = localStorage.getItem(name) || "";

    input.addEventListener("change", () => {
        localStorage.setItem(name, input.value);
    });
});
// Namoz vaqti eslatmalari
let notifiedPrayers = JSON.parse(
    localStorage.getItem("notifiedPrayers")
) || {};

setInterval(() => {
    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    const today = now.toLocaleDateString();

    prayerNames.forEach(name => {
        const prayerTime = localStorage.getItem(name);

        if (
            prayerTime === currentTime &&
            notifiedPrayers[name] !== today
        ) {
            showToast(name + " namozi vaqti bo‘ldi!");
            playAlarm();

            if ("Notification" in window &&
                Notification.permission === "granted") {
                new Notification("KUNIM 🔔", {
                    body: name + " namozi vaqti bo‘ldi!"
                });
            }

            notifiedPrayers[name] = today;
            localStorage.setItem(
                "notifiedPrayers",
                JSON.stringify(notifiedPrayers)
            );
        }
    });
}, 15000);
// Odatlar kuzatuvchisi
let habits = JSON.parse(localStorage.getItem("kunimHabits")) || [];

const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");

function showHabits() {
    habitList.innerHTML = "";

    habits.forEach((habit, index) => {
        const item = document.createElement("p");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = habit.done;

        checkbox.addEventListener("change", () => {
            habits[index].done = checkbox.checked;
            saveHabits();
        });

        const name = document.createElement("span");
        name.textContent = " " + habit.name;

        item.appendChild(checkbox);
        item.appendChild(name);
        habitList.appendChild(item);
    });
}

function saveHabits() {
    localStorage.setItem("kunimHabits", JSON.stringify(habits));
    showHabits();
}

habitForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = habitInput.value.trim();

    if (name === "") return;

    habits.push({
        name: name,
        done: false
    });

    saveHabits();
    habitInput.value = "";
});

showHabits();
// Diqqat taymeri
let timerSeconds = 25 * 60;
let timerInterval = null;
let timerMode = "work";

const timerDisplay = document.getElementById("timerDisplay");
const timerStatus = document.getElementById("timerStatus");

function updateTimer() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

document.getElementById("startTimer").addEventListener("click", () => {
    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {
        timerSeconds--;

        updateTimer();

        if (timerSeconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            if (timerMode === "work") {
                timerMode = "break";
                timerSeconds = 5 * 60;
                timerStatus.textContent = "Tanaffus vaqti! ☕";
            } else {
                timerMode = "work";
                timerSeconds = 25 * 60;
                timerStatus.textContent = "Yangi diqqat bosqichi!";
            }

            updateTimer();
        }
    }, 1000);
});

document.getElementById("pauseTimer").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

document.getElementById("resetTimer").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timerMode = "work";
    timerSeconds = 25 * 60;

    timerStatus.textContent = "Ishlash vaqti";
    updateTimer();
});

updateTimer();
// Haftalik kalendar
let weeklyPlans = JSON.parse(localStorage.getItem("kunimWeeklyPlans")) || {};

const weekDays = document.getElementById("weekDays");
const weeklyForm = document.getElementById("weeklyForm");
const weeklyTask = document.getElementById("weeklyTask");
const weeklyTaskList = document.getElementById("weeklyTaskList");

let selectedDay = new Date();

function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function showWeek() {
    weekDays.innerHTML = "";

    const today = new Date();
    const monday = new Date(today);
    monday.setHours(0, 0, 0, 0);

    const dayNumber = (monday.getDay() + 6) % 7;
    monday.setDate(monday.getDate() - dayNumber);

    const dayNames = ["Du", "Se", "Cho", "Pa", "Ju", "Sha", "Ya"];

    for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "week-day";
        button.textContent = dayNames[i] + " " + date.getDate();

        if (getDateKey(date) === getDateKey(selectedDay)) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            selectedDay = date;
            showWeek();
            showWeeklyTasks();
        });

        weekDays.appendChild(button);
    }
}

function showWeeklyTasks() {
    weeklyTaskList.innerHTML = "";

    const key = getDateKey(selectedDay);
    const tasks = weeklyPlans[key] || [];

    tasks.forEach((task, index) => {
        const item = document.createElement("p");
        item.textContent = "• " + task;

        weeklyTaskList.appendChild(item);
    });
}

weeklyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = weeklyTask.value.trim();

    if (name === "") return;

    const key = getDateKey(selectedDay);

    if (!weeklyPlans[key]) {
        weeklyPlans[key] = [];
    }

    weeklyPlans[key].push(name);

    localStorage.setItem(
        "kunimWeeklyPlans",
        JSON.stringify(weeklyPlans)
    );

    weeklyTask.value = "";
    showWeeklyTasks();
});

showWeek();
showWeeklyTasks();
// Kunlik motivatsiya
const motivations = [
    "Har bir kichik qadam katta natijaga olib boradi.",
    "Bugun boshlash uchun eng yaxshi kun.",
    "O‘zingizga ishoning, siz uddalaysiz!",
    "Muvaffaqiyat sabr va mehnatdan boshlanadi.",
    "Har kuni kechagidan bir qadam oldinga.",
    "Orzularingiz sari harakat qilishdan to‘xtamang.",
    "Bilimga sarflangan vaqt hech qachon bekor ketmaydi."
];

const dailyMotivation = document.getElementById("dailyMotivation");

const todayIndex = Math.floor(
    new Date().getTime() / (1000 * 60 * 60 * 24)
) % motivations.length;

dailyMotivation.textContent = "“" + motivations[todayIndex] + "”";