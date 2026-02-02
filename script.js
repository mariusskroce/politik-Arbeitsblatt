// Symbole und ihre korrekten Zuordnungen
const symbols = {
    a: { name: 'UN', level: 'international', symbol: '🇺🇳' },
    b: { name: 'WTO', level: 'international', symbol: '🌐' },
    c: { name: 'Internationaler Gerichtshof', level: 'international', symbol: '⚖️' },
    d: { name: 'Amnesty International', level: 'international', symbol: '✊' },
    e: { name: 'EU-Flagge', level: 'european', symbol: '🇪🇺' },
    f: { name: 'Europäischer Gerichtshof', level: 'european', symbol: '⚖️' },
    g: { name: 'OSZE', level: 'european', symbol: '🏛️' },
    h: { name: 'Flüchtlingshilfe', level: 'european', symbol: '🤝' },
    i: { name: 'Bundestag', level: 'national', symbol: '🇩🇪' },
    j: { name: 'Bundeswappen', level: 'national', symbol: '🦅' },
    k: { name: 'Bundesregierung', level: 'national', symbol: '🏛️' },
    l: { name: 'Bundesrat', level: 'national', symbol: '⚖️' },
    m: { name: 'Hessen', level: 'state', symbol: '🏛️' },
    n: { name: 'Bayern', level: 'state', symbol: '👑' },
    o: { name: 'Schleswig-Holstein', level: 'state', symbol: '🌊' },
    p: { name: 'Baden-Württemberg', level: 'state', symbol: '🏰' },
    q: { name: 'München (SWM)', level: 'municipal', symbol: '🏢' },
    r: { name: 'Stadtrat', level: 'municipal', symbol: '🏛️' },
    s: { name: 'Gemeinde', level: 'municipal', symbol: '🏘️' },
    t: { name: 'Stadtverwaltung', level: 'municipal', symbol: '📋' }
};

// Multiple Choice Fragen
const mcQuestions = [
    {
        question: 'Korruptionsbekämpfung (__)',
        options: [
            { text: 'Internationale Ebene', correct: true },
            { text: 'Europäische Ebene', correct: false },
            { text: 'Nationale Ebene', correct: false },
            { text: 'Landesebene', correct: false }
        ]
    },
    {
        question: 'Schutz der Menschenrechte (__)',
        options: [
            { text: 'Internationale Ebene', correct: true },
            { text: 'Europäische Ebene', correct: false },
            { text: 'Nationale Ebene', correct: false },
            { text: 'Kommunale Ebene', correct: false }
        ]
    },
    {
        question: 'Kindergeld erhöhen (__)',
        options: [
            { text: 'Europäische Ebene', correct: false },
            { text: 'Nationale Ebene', correct: true },
            { text: 'Landesebene', correct: false },
            { text: 'Kommunale Ebene', correct: false }
        ]
    },
    {
        question: 'Umweltschutz (__)',
        options: [
            { text: 'Europäische Ebene', correct: true },
            { text: 'Nationale Ebene', correct: true },
            { text: 'Landesebene', correct: true },
            { text: 'Kommunale Ebene', correct: true }
        ]
    },
    {
        question: 'Sicherheit auf Flughäfen (__)',
        options: [
            { text: 'Nationale Ebene', correct: true },
            { text: 'Europäische Ebene', correct: false },
            { text: 'Landesebene', correct: false },
            { text: 'Kommunale Ebene', correct: false }
        ]
    },
    {
        question: 'Friedenin der Welt (__)',
        options: [
            { text: 'Internationale Ebene', correct: true },
            { text: 'Europäische Ebene', correct: false },
            { text: 'Nationale Ebene', correct: false },
            { text: 'Kommunale Ebene', correct: false }
        ]
    },
    {
        question: 'Arbeitsbedingkeit (__)',
        options: [
            { text: 'Europäische Ebene', correct: true },
            { text: 'Nationale Ebene', correct: true },
            { text: 'Landesebene', correct: false },
            { text: 'Kommunale Ebene', correct: false }
        ]
    },
    {
        question: 'Energieversorgung (__)',
        options: [
            { text: 'Europäische Ebene', correct: true },
            { text: 'Nationale Ebene', correct: true },
            { text: 'Landesebene', correct: true },
            { text: 'Kommunale Ebene', correct: false }
        ]
    },
    {
        question: 'Kinderbetreuung (__)',
        options: [
            { text: 'Landesebene', correct: true },
            { text: 'Nationale Ebene', correct: false },
            { text: 'Europäische Ebene', correct: false },
            { text: 'Kommunale Ebene', correct: true }
        ]
    },
    {
        question: 'Gesetze auf Einklang mit der Verfassung (__)',
        options: [
            { text: 'Nationale Ebene', correct: true },
            { text: 'Europäische Ebene', correct: false },
            { text: 'Landesebene', correct: false },
            { text: 'Kommunale Ebene', correct: false }
        ]
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeTask1();
    initializeTask2();
    loadProgress();
    updateProgress();
});

// ==================== TASK 1: Symbol Zuordnung ====================

function initializeTask1() {
    const grid = document.getElementById('symbolsGrid');
    
    Object.entries(symbols).forEach(([key, symbol]) => {
        const btn = document.createElement('button');
        btn.className = 'symbol-btn';
        btn.textContent = key.toUpperCase();
        btn.dataset.symbol = key;
        btn.dataset.level = symbol.level;
        btn.onclick = () => toggleSymbol(key);
        grid.appendChild(btn);
    });
}

function toggleSymbol(symbolKey) {
    const btn = document.querySelector(`[data-symbol="${symbolKey}"]`);
    const level = symbols[symbolKey].level;
    const dropzone = document.querySelector(`[data-level="${level}"]`);
    
    // Symbol bereits zugeordnet? → entfernen
    const existing = dropzone.querySelector(`[data-symbol="${symbolKey}"]`);
    if (existing) {
        existing.remove();
        btn.classList.remove('assigned');
        saveProgress();
        return;
    }
    
    // Symbol zuordnen
    const placeholder = dropzone.querySelector('.placeholder');
    if (placeholder) placeholder.remove();
    
    const item = document.createElement('div');
    item.className = 'symbol-item';
    item.textContent = symbolKey.toUpperCase();
    item.dataset.symbol = symbolKey;
    item.onclick = (e) => {
        e.stopPropagation();
        item.remove();
        btn.classList.remove('assigned');
        saveProgress();
    };
    
    dropzone.appendChild(item);
    btn.classList.add('assigned');
    saveProgress();
}

function checkTask1() {
    let correct = 0;
    let total = 0;
    let errors = [];
    
    Object.entries(symbols).forEach(([key, symbol]) => {
        total++;
        const dropzone = document.querySelector(`[data-level="${symbol.level}"]`);
        const item = dropzone.querySelector(`[data-symbol="${key}"]`);
        
        if (item) {
            correct++;
        } else {
            errors.push(`${key}: sollte in "${symbol.level}" sein`);
        }
    });
    
    const feedback = document.getElementById('feedback1');
    if (correct === total) {
        feedback.className = 'feedback success';
        feedback.innerHTML = `✅ Perfekt! Alle Symbole richtig zugeordnet! (${correct}/${total})`;
    } else {
        feedback.className = 'feedback error';
        feedback.innerHTML = `❌ Noch nicht ganz richtig! ${correct}/${total} richtig.<br>Fehler: ${errors.slice(0, 3).join('<br>')}`;
    }
}

function resetTask1() {
    Object.keys(symbols).forEach(key => {
        const btn = document.querySelector(`[data-symbol="${key}"]`);
        const level = symbols[key].level;
        const dropzone = document.querySelector(`[data-level="${level}"]`);
        const item = dropzone.querySelector(`[data-symbol="${key}"]`);
        
        if (item) item.remove();
        btn.classList.remove('assigned');
    });
    
    document.getElementById('feedback1').className = 'feedback';
    saveProgress();
}

// ==================== TASK 2: Multiple Choice ====================

function initializeTask2() {
    const container = document.getElementById('mcQuestions');
    
    mcQuestions.forEach((q, index) => {
        const div = document.createElement('div');
        div.className = 'mc-question';
        div.dataset.index = index;
        
        let optionsHtml = '';
        q.options.forEach((option, optIndex) => {
            optionsHtml += `
                <div class="mc-option">
                    <input type="radio" id="q${index}_o${optIndex}" name="question${index}" value="${optIndex}" data-correct="${option.correct}">
                    <label for="q${index}_o${optIndex}">${option.text}</label>
                </div>
            `;
        });
        
        div.innerHTML = `<h4>${q.question}</h4><div class="mc-options">${optionsHtml}</div>`;
        container.appendChild(div);
    });
}

function checkTask2() {
    let correct = 0;
    let total = mcQuestions.length;
    const feedback = document.getElementById('feedback2');
    
    mcQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        if (selected && selected.dataset.correct === 'true') {
            correct++;
        }
    });
    
    if (correct === total) {
        feedback.className = 'feedback success';
        feedback.innerHTML = `✅ Großartig! Alle Antworten richtig! (${correct}/${total})`;
    } else {
        feedback.className = 'feedback error';
        feedback.innerHTML = `❌ Noch nicht alle richtig! ${correct}/${total} richtig. Versuche es nochmal!`;
    }
    saveProgress();
}

function resetTask2() {
    document.querySelectorAll('input[type="radio"]').forEach(input => input.checked = false);
    document.getElementById('feedback2').className = 'feedback';
    saveProgress();
}

// ==================== TASK 3: Vergleich ====================

function saveTask3() {
    const text = document.getElementById('task3Input').value;
    if (text.trim().length > 0) {
        const feedback = document.getElementById('feedback3');
        feedback.className = 'feedback success';
        feedback.innerHTML = '💾 Deine Antwort wurde gespeichert!';
        saveProgress();
    }
}

function resetTask3() {
    document.getElementById('task3Input').value = '';
    document.getElementById('feedback3').className = 'feedback';
    saveProgress();
}

// ==================== Fortschritt ====================

function saveProgress() {
    const progress = {
        task1: getTask1Data(),
        task2: getTask2Data(),
        task3: document.getElementById('task3Input').value
    };
    localStorage.setItem('worksheetProgress', JSON.stringify(progress));
    updateProgress();
}

function loadProgress() {
    const saved = localStorage.getItem('worksheetProgress');
    if (saved) {
        const progress = JSON.parse(saved);
        restoreTask1Data(progress.task1);
        restoreTask2Data(progress.task2);
        if (progress.task3) {
            document.getElementById('task3Input').value = progress.task3;
        }
    }
}

function getTask1Data() {
    const data = {};
    Object.keys(symbols).forEach(key => {
        const level = symbols[key].level;
        const dropzone = document.querySelector(`[data-level="${level}"]`);
        const item = dropzone.querySelector(`[data-symbol="${key}"]`);
        data[key] = !!item;
    });
    return data;
}

function restoreTask1Data(data) {
    Object.entries(data).forEach(([key, assigned]) => {
        if (assigned) {
            const btn = document.querySelector(`[data-symbol="${key}"]`);
            const level = symbols[key].level;
            const dropzone = document.querySelector(`[data-level="${level}"]`);
            const placeholder = dropzone.querySelector('.placeholder');
            if (placeholder) placeholder.remove();
            
            const item = document.createElement('div');
            item.className = 'symbol-item';
            item.textContent = key.toUpperCase();
            item.dataset.symbol = key;
            item.onclick = (e) => {
                e.stopPropagation();
                item.remove();
                btn.classList.remove('assigned');
                saveProgress();
            };
            
            dropzone.appendChild(item);
            btn.classList.add('assigned');
        }
    });
}

function getTask2Data() {
    const data = {};
    mcQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        data[index] = selected ? selected.value : null;
    });
    return data;
}

function restoreTask2Data(data) {
    Object.entries(data).forEach(([index, value]) => {
        if (value !== null) {
            const radio = document.querySelector(`input[name="question${index}"][value="${value}"]`);
            if (radio) radio.checked = true;
        }
    });
}

function updateProgress() {
    const progress = localStorage.getItem('worksheetProgress');
    if (progress) {
        const data = JSON.parse(progress);
        const task1Done = Object.values(data.task1).filter(v => v).length;
        const task2Done = Object.values(data.task2).filter(v => v !== null).length;
        const task3Done = data.task3 ? 1 : 0;
        
        const total = 20 + 10 + 1; // 20 symbols + 10 MC questions + 1 text task
        const completed = task1Done + task2Done + task3Done;
        const percent = (completed / total) * 100;
        
        document.getElementById('progress').style.width = percent + '%';
    }
}

function resetAll() {
    if (confirm('Möchtest du wirklich alle Antworten löschen?')) {
        localStorage.removeItem('worksheetProgress');
        resetTask1();
        resetTask2();
        resetTask3();
        updateProgress();
        alert('✅ Alles zurückgesetzt!');
    }
}

function exportProgress() {
    const progress = localStorage.getItem('worksheetProgress');
    if (!progress) {
        alert('Noch keine Daten vorhanden!');
        return;
    }
    
    const data = JSON.parse(progress);
    const text = `
Arbeitsblatt 08: Oben oder unten? - Die Ebenen der Politik
=====================================================

AUFGABE 1: Symbole zuordnen
${Object.entries(data.task1).map(([k, v]) => `${k.toUpperCase()}: ${v ? '✅ Zugeordnet' : '❌ Nicht zugeordnet'}`).join('\n')}

AUFGABE 2: Multiple Choice
${Object.entries(data.task2).map(([idx, val]) => {
    const q = mcQuestions[idx];
    return `Frage ${parseInt(idx) + 1}: ${val !== null ? `✅ ${q.options[val].text}` : '❌ Nicht beantwortet'}`;
}).join('\n')}

AUFGABE 3: Vergleich
${data.task3 || '(Keine Antwort)'}

Exportiert: ${new Date().toLocaleString('de-DE')}
    `;
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Arbeitsblatt08_${new Date().getTime()}.txt`;
    a.click();
}
