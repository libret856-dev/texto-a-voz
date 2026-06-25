// ============================================
// Referencias al DOM
// ============================================
const textarea = document.getElementById('text-input');
const voiceSelect = document.getElementById('voice-select');
const rateSlider = document.getElementById('rate');
const rateValue = document.getElementById('rate-value');
const pitchSlider = document.getElementById('pitch');
const pitchValue = document.getElementById('pitch-value');
const volumeSlider = document.getElementById('volume');
const volumeValue = document.getElementById('volume-value');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const resumeBtn = document.getElementById('resume-btn');
const stopBtn = document.getElementById('stop-btn');
const statusText = document.getElementById('status-text');
const statusIndicator = document.getElementById('status-indicator');

// ============================================
// Estado de la aplicacion
// ============================================
let voices = [];
let isSpeaking = false;
let isPaused = false;

// ============================================
// Actualiza la interfaz segun el estado
// ============================================
function updateUI() {
    if (isPaused) {
        statusText.textContent = 'En pausa';
        statusIndicator.className = 'status-indicator paused';
    } else if (isSpeaking) {
        statusText.textContent = 'Reproduciendo...';
        statusIndicator.className = 'status-indicator speaking';
    } else {
        statusText.textContent = 'Detenido';
        statusIndicator.className = 'status-indicator';
    }

    playBtn.disabled = isSpeaking && !isPaused;
    pauseBtn.disabled = !isSpeaking || isPaused;
    resumeBtn.disabled = !isPaused;
    stopBtn.disabled = !isSpeaking;
}

// ============================================
// Carga las voces disponibles del navegador
// ============================================
function populateVoices() {
    voices = speechSynthesis.getVoices();
    const currentValue = voiceSelect.value;
    voiceSelect.innerHTML = '<option value="">-- Selecciona una voz --</option>';

    voices.forEach((voice, i) => {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${voice.name} (${voice.lang})`;
        if (voice.lang.startsWith('es')) {
            option.selected = true;
        }
        voiceSelect.appendChild(option);
    });

    if (currentValue) {
        voiceSelect.value = currentValue;
    }
}

populateVoices();
speechSynthesis.onvoiceschanged = populateVoices;

// ============================================
// Crea un objeto SpeechSynthesisUtterance
// con la configuracion actual
// ============================================
function createUtterance() {
    const utterance = new SpeechSynthesisUtterance(textarea.value);

    const selectedIndex = voiceSelect.value;
    if (selectedIndex !== '') {
        utterance.voice = voices[parseInt(selectedIndex)];
    }

    utterance.rate = parseFloat(rateSlider.value);
    utterance.pitch = parseFloat(pitchSlider.value);
    utterance.volume = parseFloat(volumeSlider.value);
    utterance.lang = 'es-ES';

    utterance.onstart = () => {
        isSpeaking = true;
        isPaused = false;
        updateUI();
    };

    utterance.onend = () => {
        isSpeaking = false;
        isPaused = false;
        updateUI();
    };

    utterance.onpause = () => {
        isPaused = true;
        updateUI();
    };

    utterance.onresume = () => {
        isPaused = false;
        updateUI();
    };

    utterance.onerror = () => {
        isSpeaking = false;
        isPaused = false;
        updateUI();
    };

    return utterance;
}

// ============================================
// Evento: Reproducir / Reanudar
// ============================================
playBtn.addEventListener('click', () => {
    if (isPaused) {
        speechSynthesis.resume();
        return;
    }

    if (!textarea.value.trim()) {
        alert('Escribe o pega algún texto primero.');
        return;
    }

    speechSynthesis.cancel();
    const utterance = createUtterance();
    speechSynthesis.speak(utterance);
});

// ============================================
// Evento: Pausar
// ============================================
pauseBtn.addEventListener('click', () => {
    speechSynthesis.pause();
});

// ============================================
// Evento: Reanudar
// ============================================
resumeBtn.addEventListener('click', () => {
    speechSynthesis.resume();
});

// ============================================
// Evento: Detener
// ============================================
stopBtn.addEventListener('click', () => {
    speechSynthesis.cancel();
    isSpeaking = false;
    isPaused = false;
    updateUI();
});

// ============================================
// Sliders: actualizan el valor mostrado
// ============================================
rateSlider.addEventListener('input', () => {
    rateValue.textContent = rateSlider.value;
});

pitchSlider.addEventListener('input', () => {
    pitchValue.textContent = pitchSlider.value;
});

volumeSlider.addEventListener('input', () => {
    volumeValue.textContent = volumeSlider.value;
});

updateUI();
