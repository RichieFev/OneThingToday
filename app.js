// Task pools organized by energy level
const tasks = {
    low: [
        "Open the email you've been avoiding. No need to reply.",
        "Spend 5 minutes clearing one surface.",
        "Take a short walk. No goal.",
        "Drink a glass of water and sit quietly for 2 minutes.",
        "Put away just 5 things that are out of place.",
        "Write down one thing you're grateful for.",
        "Stretch for 3 minutes. Any way that feels good.",
        "Open a window and breathe fresh air for a moment.",
        "Text someone you've been meaning to check in with.",
        "Listen to one song you love, all the way through."
    ],
    okay: [
        "Set a 10-minute timer and work on the most important thing.",
        "Make one phone call you've been putting off.",
        "Spend 15 minutes organizing one drawer or shelf.",
        "Write down three things you want to remember from today.",
        "Do one small home repair or improvement you've noticed.",
        "Plan one meal for this week and add ingredients to your list.",
        "Spend 20 minutes on a creative project you enjoy.",
        "Clean one room or area that's been bothering you.",
        "Reach out to someone you care about.",
        "Do one thing that will make tomorrow easier."
    ],
    high: [
        "Tackle the one task you've been avoiding most.",
        "Spend 30 minutes on a project that matters to you.",
        "Make progress on something that's been on your mind.",
        "Do something kind for someone else today.",
        "Complete one thing that will give you peace of mind.",
        "Work on a goal you care about for 30 minutes.",
        "Take action on something you've been thinking about.",
        "Do something that will make you feel accomplished.",
        "Focus on one thing that will move you forward.",
        "Spend time on what feels most important right now."
    ]
};

// State management
let currentEnergy = null;
let currentTask = null;
let currentDate = null;

// Initialize app
function init() {
    checkDailyReset();
    const savedState = getSavedState();
    
    if (savedState && savedState.date === getTodayDate()) {
        // User already has a task for today
        if (savedState.completed) {
            showScreen('completion');
        } else {
            currentEnergy = savedState.energy;
            currentTask = savedState.task;
            showScreen('task-display');
            displayTask(savedState.task);
        }
    }
}

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    setTimeout(() => {
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }
    }, 100);
}

function showEnergySelection() {
    showScreen('energy-selection');
}

function selectEnergy(energy) {
    currentEnergy = energy;
    generateTask(energy);
    showScreen('task-display');
}

function generateTask(energy) {
    const taskPool = tasks[energy] || tasks.okay;
    const randomTask = taskPool[Math.floor(Math.random() * taskPool.length)];
    currentTask = randomTask;
    currentDate = getTodayDate();
    
    displayTask(randomTask);
    saveState({
        energy: energy,
        task: randomTask,
        date: currentDate,
        completed: false
    });
}

function generateNewTask() {
    if (currentEnergy) {
        generateTask(currentEnergy);
    }
}

function displayTask(task) {
    const taskElement = document.getElementById('task-text');
    if (taskElement) {
        taskElement.textContent = task;
    }
}

function completeTask() {
    saveState({
        energy: currentEnergy,
        task: currentTask,
        date: currentDate,
        completed: true
    });
    showScreen('completion');
}

function skipTask() {
    // Just go back to energy selection
    showScreen('energy-selection');
    currentTask = null;
    currentEnergy = null;
}

// LocalStorage helpers
function getTodayDate() {
    return new Date().toDateString();
}

function checkDailyReset() {
    const savedState = getSavedState();
    if (savedState && savedState.date !== getTodayDate()) {
        localStorage.removeItem('oneThingToday');
    }
}

function getSavedState() {
    try {
        const saved = localStorage.getItem('oneThingToday');
        return saved ? JSON.parse(saved) : null;
    } catch (e) {
        return null;
    }
}

function saveState(state) {
    try {
        localStorage.setItem('oneThingToday', JSON.stringify(state));
    } catch (e) {
        console.error('Failed to save state:', e);
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

