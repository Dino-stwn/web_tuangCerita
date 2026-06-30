const form = document.getElementById('journal-form');
const dateInput = document.getElementById('date');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const moodButtons = document.querySelectorAll('.mood-btn');
const entriesList = document.getElementById('entries-list');
const emptyState = document.getElementById('empty-state');

let selectedMood = '';

dateInput.value = new Date().toISOString().split('T')[0];

moodButtons.forEach(button => {
    button.addEventListener('click', () => {
        moodButtons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        selectedMood = button.getAttribute('data-mood');
    });
});

let journalDB = JSON.parse(localStorage.getItem('dailyJournalFitDB')) || [];

function renderEntries() {
    entriesList.innerHTML = '';

    if (journalDB.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    const sortedDB = journalDB.sort((a, b) => b.id - a.id);

    sortedDB.forEach(entry => {
        const item = document.createElement('div');
        item.classList.add('log-item');

        item.innerHTML = `
            <div class="log-date">${formatDate(entry.date)}</div>
            <div class="log-mood">${entry.mood}</div>
            <div class="log-text-content">
                <h4 class="log-title">${entry.title}</h4>
                <p class="log-body">${entry.content.substring(0, 60)}${entry.content.length > 60 ? '...' : ''}</p>
            </div>
            <button class="btn-delete" onclick="deleteEntry(${entry.id})">❌</button>
        `;
        entriesList.appendChild(item);
    });
}

function formatDate(dateString) {
    const parts = dateString.split('-');
    return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : dateString;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!selectedMood) {
        alert('Silakan pilih salah satu mood!');
        return;
    }

    const newEntry = {
        id: Date.now(),
        date: dateInput.value,
        title: titleInput.value,
        content: contentInput.value,
        mood: selectedMood
    };

    journalDB.push(newEntry);
    localStorage.setItem('dailyJournalFitDB', JSON.stringify(journalDB));

    titleInput.value = '';
    contentInput.value = '';
    moodButtons.forEach(btn => btn.classList.remove('selected'));
    selectedMood = '';

    renderEntries();
});

window.deleteEntry = function(id) {
    if (confirm('Hapus log catatan ini?')) {
        journalDB = journalDB.filter(entry => entry.id !== id);
        localStorage.setItem('dailyJournalFitDB', JSON.stringify(journalDB));
        renderEntries();
    }
};

renderEntries();