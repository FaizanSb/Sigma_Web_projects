<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Speech to Text Tracker</title>
  <link rel="stylesheet" href="indexStyle.css" />
  <style>
    .navbar {
      background-color: #FFD700;
      /* Golden */
      padding: 12px 0;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .navbar a {
      color: #003366;
      /* Dark Blue */
      text-decoration: none;
      margin: 0 20px;
      font-weight: bold;
      font-size: 18px;
    }

    .navbar a:hover {
      text-decoration: underline;
    }

    #messageBox {
      color: white !important;
    }
  </style>
</head>

<body>


  <div class="navbar">

    <a href="welcome.php">Home</a>
    <a href="index.php">Generate Summaries</a>
    <a href="saved_summaries.php">View Summaries</a>
  </div>



  <div class="container">

    <h1 class="class1">Speak To Text Tracker</h1>



    <textarea id="output" rows="10" cols="50" placeholder="Speech will appear here..."></textarea>
    <div class="button-container">
      <button id="startStopBtn">Start Listening</button>
      <button id="pauseRecording">Pause Recording</button>
    </div>

    <div id="saveTranscripts"></div>


    <textarea id="summaryOutput" rows="5" cols="50" placeholder="Summary will appear here..."></textarea>

    <div id="messageBox" style="color:white; font-weight: bold;"></div>
    <div class="summary-button-container">
      <button id="summarizeBtn">Summarize Text</button>
      <button id="saveSummaryBtn">Save Summary</button>
    </div>

  </div>



  <script>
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
        const transcript = event.results[i][0].transcript.trim();

        if (event.results[i].isFinal) {
          // Add a period if the sentence doesn't already end with punctuation
          const punctuated = /[.?!]$/.test(transcript) ? transcript : transcript + ".";
          finalTranscript += punctuated + " ";
        } else {
          interimTranscript += transcript + " ";
        }
      }

      output.value = finalTranscript + interimTranscript;
    };


    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
    };

    function summarizeText(text) {
      // Split into sentences using punctuation OR inferred breaks
      let sentences = text.match(/[^\.!\?]+[\.!\?]+/g);
      if (!sentences || sentences.length === 0) {
        sentences = text.split(/(?<=\s{2,})|(?<=[a-z])(?=[A-Z])|\n+/g);
      }

      // Remove empty or too short sentences
      sentences = sentences.map(s => s.trim()).filter(s => s.length > 10);

      const stopWords = new Set([
        "the", "is", "in", "and", "a", "to", "of", "it", "that", "this", "with",
        "for", "on", "as", "are", "was", "were", "be", "by", "an", "at", "or"
      ]);

      const wordFreq = {};
      const words = text.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/);
      words.forEach(word => {
        if (!stopWords.has(word)) {
          wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
      });

      // Score each sentence
      const sentenceScores = sentences.map(sentence => {
        let score = 0;
        const seen = new Set();
        const sentenceWords = sentence.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/);
        sentenceWords.forEach(word => {
          if (!stopWords.has(word) && !seen.has(word)) {
            score += (wordFreq[word] || 0);
            seen.add(word);
          }
        });
        return {
          sentence: sentence.trim(),
          score
        };
      });

      // Sort by score and remove near-duplicate sentences
      const selected = [];
      const used = new Set();
      sentenceScores
        .sort((a, b) => b.score - a.score)
        .forEach(obj => {
          const simplified = obj.sentence.toLowerCase().replace(/[^\w\s]/g, "").slice(0, 20);
          if (!used.has(simplified)) {
            selected.push(obj.sentence);
            used.add(simplified);
          }
          if (selected.length >= 3) return;
        });

      return selected.join(" ");
    }


    document.getElementById("summarizeBtn").addEventListener("click", () => {
      const inputText = document.getElementById("output").value;
      const summary = summarizeText(inputText);
      document.getElementById("summaryOutput").value = summary;
    });

    document.getElementById("saveSummaryBtn").addEventListener("click", () => {
      const summary = document.getElementById("summaryOutput").value.trim();
      const messageBox = document.getElementById("messageBox");

      if (!summary) {
        alert("Summary is empty. Cannot save.");
        return;
      }

      fetch("save_summary.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: "summary=" + encodeURIComponent(summary),
        })
        .then(response => response.text())
        .then(data => {
          messageBox.textContent = data;
          messageBox.style.color = "green";
        })
        .catch(error => {
          messageBox.textContent = "Error saving summary.";
          messageBox.style.color = "red";
          console.error("AJAX error:", error);
        });
    });

    function loadSummaries() {
      fetch("fetch_summaries.php")
        .then(response => response.json())
        .then(data => {
          const container = document.getElementById("saveTranscripts");
          container.innerHTML = "";
          data.forEach(item => {
            const div = document.createElement("div");
            div.style.border = "1px solid black";
            div.style.margin = "10px";
            div.style.padding = "10px";
            div.innerHTML = `
            <strong>ID: ${item.id}</strong><br/>
            <textarea id="summary_${item.id}" rows="3" cols="50" readonly>${item.summary}</textarea><br/>
            <button onclick="enableEdit(${item.id})" id="editBtn_${item.id}">Edit</button>
            <button onclick="updateSummary(${item.id})" id="saveBtn_${item.id}" style="display:none;">Save</button>
            <button onclick="deleteSummary(${item.id})">Delete</button>
          `;
            container.appendChild(div);
          });
        });
    }

    function enableEdit(id) {
      const textarea = document.getElementById(`summary_${id}`);
      const saveBtn = document.getElementById(`saveBtn_${id}`);
      const editBtn = document.getElementById(`editBtn_${id}`);
      textarea.removeAttribute("readonly");
      textarea.focus();
      saveBtn.style.display = "inline";
      editBtn.style.display = "none";
    }

    function updateSummary(id) {
      const summary = document.getElementById(`summary_${id}`).value;
      fetch("update_delete_summary.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: `id=${id}&summary=${encodeURIComponent(summary)}&action=update`
        })
        .then(res => res.text())
        .then(msg => {
          alert(msg);
          const textarea = document.getElementById(`summary_${id}`);
          const saveBtn = document.getElementById(`saveBtn_${id}`);
          const editBtn = document.getElementById(`editBtn_${id}`);
          textarea.setAttribute("readonly", true);
          saveBtn.style.display = "none";
          editBtn.style.display = "inline";
        });
    }

    function deleteSummary(id) {
      if (!confirm("Are you sure you want to delete this summary?")) return;
      fetch("update_delete_summary.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: `id=${id}&action=delete`
        })
        .then(res => res.text())
        .then(msg => {
          alert(msg);
          loadSummaries();
        });
    }

    // window.onload = loadSummaries;
  </script>
</body>

</html>