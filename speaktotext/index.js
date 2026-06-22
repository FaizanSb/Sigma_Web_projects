const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.interimResults = true;

let isListening = false;
let finalTranscript = '';

const output = document.getElementById("output");
const startStopBtn = document.getElementById("startStopBtn");
const pauseButton = document.getElementById("pauseRecording");

startStopBtn.addEventListener("click", () => {
    if (!isListening) {
        // Starting new recording session: reset transcript and output
        finalTranscript = '';
        output.value = '';
        recognition.start();
        startStopBtn.textContent = "Stop Listening";
        pauseButton.textContent = "Pause Recording";
        isListening = true;
    } else {
        recognition.stop();
        startStopBtn.textContent = "Start Listening";
        pauseButton.textContent = "Pause Recording";
        isListening = false;
    }
});

pauseButton.addEventListener("click", () => {
    if (isListening) {
        recognition.stop();
        pauseButton.textContent = "Resume Recording";
        isListening = false;
    } else {
        recognition.start();
        pauseButton.textContent = "Pause Recording";
        isListening = true;
    }
});

recognition.onresult = (event) => {
    let interimTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
        } else {
            interimTranscript += transcript;
        }
    }

    output.value = finalTranscript + interimTranscript;
};

recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
};

// Function to summarize text

function summarizeText(text) {
    const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [];
    const wordFreq = {};
    const stopWords = ["the", "is", "in", "and", "a", "to", "of", "it", "that", "this", "with", "for", "on", "as", "are"];

    // Count word frequency
    text.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/).forEach(word => {
        if (!stopWords.includes(word)) {
            wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
    });

    // Score each sentence
    const sentenceScores = sentences.map(sentence => {
        let score = 0;
        const words = sentence.toLowerCase().split(/\s+/);
        words.forEach(word => {
            if (wordFreq[word]) score += wordFreq[word];
        });
        return { sentence, score };
    });

    // Sort by score and pick top 1-3 sentences
    const topSentences = sentenceScores
        .sort((a, b) => b.score - a.score)
        .slice(0, 2)
        .map(obj => obj.sentence.trim());

    return topSentences.join(" ");
}

// Attach to button
document.getElementById("summarizeBtn").addEventListener("click", () => {
    const inputText = document.getElementById("output").value;
    const summary = summarizeText(inputText);
    document.getElementById("summaryOutput").value = summary;
});

document.getElementById("saveSummaryForm").addEventListener("submit", function(e) {
    // Copy the summary into the hidden field
    const summary = document.getElementById('summaryOutput').value;
    document.getElementById('hiddenSummaryInput').value = summary;

    // Optional: Prevent submission if summary is empty
    if (!summary.trim()) {
        e.preventDefault();
        alert("Summary is empty. Cannot save.");
    }
});
