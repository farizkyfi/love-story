const playBtn = document.getElementById("playBtn");
const music = document.getElementById("bgMusic");
const episodesSection = document.getElementById("episodes");

let isPlaying = false;

playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    music.volume = 0.25;
    music.play();
    playBtn.textContent = "❚❚ Pause";
    isPlaying = true;

    // ✨ scroll ke episode
    episodesSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } else {
    music.pause();
    playBtn.textContent = "▶ Play";
    isPlaying = false;
  }
});
