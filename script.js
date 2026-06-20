const srcText = document.getElementById('srcText');
const tgtText = document.getElementById('tgtText');
const charNum = document.getElementById('charNum');
const transBtn = document.getElementById('transBtn');
const toastBox = document.getElementById('toastBox');

// Dynamic character counter
srcText.addEventListener('input', () => {
    charNum.textContent = srcText.value.length;
    if (!srcText.value.trim()) tgtText.value = "";
});

// Language and text content swapper
document.getElementById('swapBtn').addEventListener('click', () => {
    const sL = document.getElementById('srcLang');
    const tL = document.getElementById('tgtLang');
    const tempL = sL.value; sL.value = tL.value; tL.value = tempL;

    const tempT = srcText.value; srcText.value = tgtText.value; tgtText.value = tempT;
    charNum.textContent = srcText.value.length;
});

// Live API Translator Connection Engine
transBtn.addEventListener('click', async () => {
    const text = srcText.value.trim();
    if (!text) { alert("Please type some text first!"); return; }

    transBtn.innerHTML = `<span>Querying Translation AI Engine...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    
    const sL = document.getElementById('srcLang').value;
    const tL = document.getElementById('tgtLang').value;
    
    if (sL === tL) {
        tgtText.value = text;
        resetButton();
        return;
    }

    const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sL}|${tL}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        if (data.responseData) {
            tgtText.value = data.responseData.translatedText;
            triggerToast("Translation executed successfully!");
        } else {
            tgtText.value = "Error: Unable to process response data.";
        }
    } catch (error) {
        tgtText.value = "Connection Error: Could not reach the translation server.";
        console.error(error);
    } finally {
        resetButton();
    }
});

function resetButton() {
    transBtn.innerHTML = `<span>Translate Content</span> <i class="fa-solid fa-arrow-right"></i>`;
}

// Clipboard copy system functions
function initClipboard(btnId, targetId) {
    document.getElementById(btnId).addEventListener('click', () => {
        const text = document.getElementById(targetId).value;
        if (text) {
            navigator.clipboard.writeText(text);
            triggerToast("Copied to clipboard!");
        }
    });
}
initClipboard('copySrc', 'srcText');
initClipboard('copyTgt', 'tgtText');

// Audio text-to-speech engine functions
function initAudio(btnId, targetId, langId) {
    document.getElementById(btnId).addEventListener('click', () => {
        const text = document.getElementById(targetId).value;
        if (text) {
            const talk = new SpeechSynthesisUtterance(text);
            talk.lang = document.getElementById(langId).value;
            window.speechSynthesis.speak(talk);
        }
    });
}
initAudio('speakSrc', 'srcText', 'srcLang');
initAudio('speakTgt', 'tgtText', 'tgtLang');

function triggerToast(msg) {
    toastBox.textContent = msg;
    toastBox.classList.add('show');
    setTimeout(() => toastBox.classList.remove('show'), 2000);
}