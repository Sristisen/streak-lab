// Loader Logic (Diet Code Theme)
let progress = 0;
const loaderProgress = document.getElementById('loadProgress');
const loader = document.getElementById('loader');
const app = document.querySelector('.app-container');

console.log("Streak Lab: Initializing Data Fetch...");

let interval = setInterval(() => {
    progress += Math.floor(Math.random() * 20);
    if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                app.style.display = 'flex';
                console.log("Streak Lab: Data Synced with Diet Code.");
            }, 800);
        }, 600);
    }
    loaderProgress.innerText = progress + '%';
}, 120);

// Habit Logic
let habits = JSON.parse(localStorage.getItem('dietCodeStreaks')) || [];

function updateUI() {
    const container = document.getElementById('habitContainer');
    container.innerHTML = '';
    
    habits.forEach((habit, index) => {
        const card = document.createElement('div');
        card.className = `habit-card ${habit.completed ? 'done' : ''}`;
        card.innerHTML = `
            <h3>${habit.completed ? '✅' : '🔴'}</h3>
            <p style="font-weight:700">${habit.text}</p>
            <button onclick="toggle(${index})" style="padding:5px 10px; font-size:10px">${habit.completed ? 'Undo' : 'Execute'}</button>
            <span onclick="remove(${index})" style="cursor:pointer; margin-left:10px; font-size:12px">✕</span>
        `;
        container.appendChild(card);
    });

    const total = habits.length;
    const done = habits.filter(h => h.completed).length;
    const score = total === 0 ? 0 : Math.round((done / total) * 100);
    
    document.getElementById('progress-fill').style.width = score + '%';
    document.getElementById('effPercent').innerText = score + '%';
    
    localStorage.setItem('dietCodeStreaks', JSON.stringify(habits));
}

document.getElementById('addBtn').onclick = () => {
    const inp = document.getElementById('habitInput');
    if (inp.value) {
        habits.push({ text: inp.value, completed: false });
        inp.value = '';
        updateUI();
    }
};

window.toggle = (i) => { habits[i].completed = !habits[i].completed; updateUI(); };
window.remove = (i) => { habits.splice(i, 1); updateUI(); };

// Set Date
document.getElementById('dateDisplay').innerText = new Date().toLocaleDateString(undefined, {month: 'long', day: 'numeric'});
updateUI();