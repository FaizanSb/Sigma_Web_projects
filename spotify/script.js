
// 🎵 Global variables
let currentSong = new Audio();
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let playBtn = document.getElementById("play");
let songElement = document.getElementById('sName');
let artistElement = document.getElementById('aName');
let currentTime = document.querySelector('.currentTime');
let duration = document.querySelector('.totalTime');
let currentIndex = 0;
let folder;
let songs = [];


async function loadFolder(folderName = '') {
    let response = await fetch(`Songs/${folderName}`);
    let text = await response.text();
    let div = document.createElement('div');
    div.innerHTML = text;
    
    let as = div.getElementsByTagName("a");
    let songsArray = [];

   for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
        let filename = element.getAttribute('href').split("/").pop(); // only file name
        songsArray.push(`Songs/${folderName}/${filename}`);
    }
}

    return songsArray;
}

// 🔹 Fetch songs from folder

async function getSongs() {
    let a = await fetch("Songs/");
    let response = await a.text();

    let div = document.createElement("div");
    div.innerHTML = response;

    let as = div.getElementsByTagName("a");
    let Songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            let filename = element.href.split("/Songs/")[1];
            Songs.push("Songs/" + encodeURIComponent(filename));
        }
    }

    return Songs;
}

// 🔹 Play music + update UI
function playMusic(track, index) {
    currentSong.src = track;
    currentSong.load();

    currentSong.play()
        .then(() => {

            playBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`;

            // ✅ update displayed song/artist info
            let sNameVal = decodeURIComponent(track.split("/").pop());
            let aNameVal = "Faizan";
            songElement.textContent = sNameVal;
            artistElement.textContent = aNameVal;

            currentIndex = index; // ✅ keep index in sync

        })
        .catch(err => {
            console.error("Playback failed:", err);
        });
}

currentSong.addEventListener('timeupdate', () => {
    let curr = currentSong.currentTime;
    let dur = currentSong.duration;

    currentTime.textContent = formatTime(curr);
    duration.textContent = formatTime(dur);

    if (!isNaN(dur)) {
        let progress = (curr / dur) * 100;

        document.querySelector(".black").style.width = `${progress}%`;
        document.querySelector(".circle").style.left = `${progress}%`;
    }
    if(curr===dur){
        // playBtn.innerHTML = `<i class="fa-solid fa-play"></i>`;
        currentIndex++;
        playMusic(songs[currentIndex], currentIndex);
    }
});

document.querySelector(".seekbar").addEventListener('click', (e) => {

    const seekbar = e.currentTarget; // always the .seekbar
    const clickX = e.offsetX;
    const seekbarWidth = seekbar.clientWidth;

    let percentage = (clickX / seekbarWidth) * 100;

    document.querySelector(".circle").style.left = percentage + "%";
    document.querySelector(".black").style.width = percentage + "%";
    currentSong.currentTime = (percentage / 100) * currentSong.duration;
});

// To manage the volume 
let context = new AudioContext();
let gainNode = context.createGain();
let src = context.createMediaElementSource(currentSong);
src.connect(gainNode).connect(context.destination);

document.querySelector(".volumeSlider").addEventListener('click', (e) => {

    const seekbar = e.currentTarget; // always the .seekbar

    const clickX = e.offsetX;
    const seekbarWidth = seekbar.clientWidth;

    let percentage = (clickX / seekbarWidth) * 100;

    document.querySelector(".Vcircle").style.left = percentage + "%";
    document.querySelector(".green").style.width = percentage + "%";

    gainNode.gain.value = percentage / 100;

});

// 🔹 Format seconds → mm:ss

function formatTime(seconds) {
    if(isNaN(seconds)) return "00:00";
    let mins = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (secs < 10) secs = `0${secs}`;
    return `${mins}:${secs}`;
}

//  Main function
async function main(cardElement) {
    // get folder name from card attribute
    let folderName = cardElement.getAttribute("data-folder");
    console.log("Clicked folder:", folderName);

    songs = await loadFolder(folderName);
    console.log("Songs array:", songs);

    let songUL = document.querySelector(".songList ul");
    songUL.innerHTML = ""; // clear old list

    // build playlist UI
    songs.forEach((song, i) => {
        let li = document.createElement("li");
        let filename = decodeURIComponent(song.split("/").pop());

        li.setAttribute("data-song", song);
        li.setAttribute("data-index", i);

        li.innerHTML = `
            <i class="fa-solid fa-music"></i>
            <div class="info">
                <div class="songInfo">
                    <div class="title">${decodeURIComponent(filename)}</div>
                    <div class="artist">Faizan</div>
                </div>
                <span class="span">Play Now <i class="fa-solid fa-play"></i></span>
            </div>
        `;

        songUL.appendChild(li);
    });

    // click on song → play it
    Array.from(document.querySelectorAll('.songList ul li')).forEach(e => {
        e.addEventListener('click', () => {
            let track = e.getAttribute("data-song");
            let index = parseInt(e.getAttribute("data-index"));
            playMusic(track, index);
        });
    });
    document.getElementById("play").addEventListener('click', () =>{
        if(currentSong.paused) {
            currentSong.play();
            document.getElementById("play").innerHTML = `<i class="fa-solid fa-pause"></i>`;
        }
        else {
            currentSong.pause();
            document.getElementById("play").innerHTML = `<i class="fa-solid fa-play"></i>`;
        }
    })
    document.getElementById('prev').addEventListener('click', () => {
        currentIndex--;
        if (currentIndex >= 0) {
            let track = songs[currentIndex];
            playMusic(track, currentIndex);
        }else{
            currentIndex = songs.length - 1;
            let track = songs[currentIndex];
            playMusic(track, currentIndex);
        }
    });
    document.getElementById('next').addEventListener('click', () => {
        currentIndex++;
        if(currentIndex<songs.length) {
            let track = songs[currentIndex];
            playMusic(track, currentIndex);
        }else{
            currentIndex = 0;
            let track = songs[currentIndex];
            playMusic(track, currentIndex);
        }
    });


    
}



let hamburger = document.querySelector('.hamburger');
let left = document.querySelector('.left');
hamburger.addEventListener('click', () => {
    left.style.left = '0%';
});
let close = document.querySelector('.close');
close.addEventListener('click', () => {
    left.style.left = '-100%';
})

main();
