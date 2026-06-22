<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Speak to Text Tracker - Welcome</title>
  <link rel="stylesheet" href="/welcomeStyle.css">

  <style>
    /* Apply a modern, clean layout */
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f0f2f5;
  color: #002244;
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.header {
  background-color: #002244;
  color: #FFD700;
  text-align: center;
  padding: 30px 20px 10px;
}

.header h1 {
  margin: 0;
  font-size: 2.5rem;
}

.subtitle {
  margin-top: 10px;
  font-size: 1rem;
  color: #ffeb99;
}

.main-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.main-btn {
  padding: 15px 30px;
  font-size: 1.2rem;
  background-color: #FFD700;
  color: #002244;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.main-btn:hover {
  background-color: #e6c200;
}

.footer {
  background-color: #002244;
  color: #FFD700;
  text-align: center;
  padding: 15px;
  font-size: 0.9rem;
}

.main-content::before {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.4); /* dark transparent overlay */
  z-index: 0;
}

.main-content {
  position: relative;
}

.main-btn {
  position: relative;
  z-index: 1;
}

.main-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url('bgimg.webp'); /* Replace with your actual image path */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}


  </style>

</head>

<body>

  <header class="header">
    <h1>Speak to Text Tracker</h1>
    <p class="subtitle">Effortless speech-to-text conversion and summary management</p>
  </header>

 <main class="main-content">
  <button class="main-btn" onclick="window.location.href = 'index.php'">Go to Main Page</button>
</main>


  <footer class="footer">
    <p>Developed by M Faizan & M Sufyan</p>
    <p>BSCS 6th Semester, GCUF</p>
  </footer>

</body>

</html>
