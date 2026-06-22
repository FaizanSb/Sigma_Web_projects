<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Saved Summaries</title>
  <link rel="stylesheet" href="indexStyle.css" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <style>
    textarea {
      width: 90%;
      margin-top: 5px;
      padding: 10px;
      border: 2px solid #FFD700;
      background-color: #F0E68C;
      color: #003366;
    }

    .summaryBox {
      background-color: #004080;
      padding: 15px;
      margin: 15px auto;
      border-radius: 10px;
      box-shadow: 3px 3px 12px rgba(0, 0, 0, 0.3);
      width: 90%;
      color: #FFD700;
    }

    .summaryBox button {
      background-color: #FFD700;
      color: #003366;
      padding: 8px 12px;
      border: none;
      border-radius: 5px;
      font-weight: bold;
      margin: 5px 3px;
      cursor: pointer;
    }

    .summaryBox button:hover {
      background-color: #FFC000;
    }

    h2 {
      color: #FFD700;
    }

    body {
      background-color: #003366;
      color: #FFD700;
      font-family: Arial, sans-serif;
      text-align: center;
    }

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

  </style>
</head>
<body>

<div class="navbar">
  
  <a href="welcome.php">Home</a>
  <a href="index.php">Generate Summaries</a>
  <a href="saved_summaries.php">View Summaries</a>
</div>

<h2>Saved Summaries</h2>
<div id="saveTranscripts"></div>

<script>
  const { jsPDF } = window.jspdf;

  function loadSummaries() {
    fetch("fetch_summaries.php")
      .then(response => response.json())
      .then(data => {
        const container = document.getElementById("saveTranscripts");
        container.innerHTML = "";
        data.forEach(item => {
          const div = document.createElement("div");
          div.className = "summaryBox";
          div.innerHTML = `
            <strong>ID: ${item.id}</strong><br/>
            <textarea id="summary_${item.id}" rows="4" readonly>${item.summary}</textarea><br/>
            <button onclick="enableEdit(${item.id})" id="editBtn_${item.id}">Edit</button>
            <button onclick="updateSummary(${item.id})" id="saveBtn_${item.id}" style="display:none;">Save</button>
            <button onclick="deleteSummary(${item.id})">Delete</button>
            <button onclick="exportToPDF(${item.id})">Export to PDF</button>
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
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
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
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
      body: `id=${id}&action=delete`
    })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      loadSummaries();
    });
  }

  function exportToPDF(id) {
    const text = document.getElementById(`summary_${id}`).value;
    const doc = new jsPDF();
    doc.setFontSize(12);
    doc.text(`Summary ID: ${id}`, 10, 10);
    const lines = doc.splitTextToSize(text, 180);
    doc.text(lines, 10, 20);
    doc.save(`summary_${id}.pdf`);
  }

  window.onload = loadSummaries;
</script>

<button onclick="window.location.href = 'index.php'" style="margin-top: 20px;">Go to Main Page</button>

</body>
</html>
