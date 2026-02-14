function playEpisode(number) {
  const overlay = document.getElementById("pageTransition");
  const text = document.getElementById("transitionText");

  const titles = {
    1: "Episode 1 — The First Meet",
    2: "Episode 2 — Falling Slowly",
    3: "Episode 3 — Almost Real",
    4: "Episode 4 — Between The Lines"
  };

  text.textContent = titles[number];
  overlay.classList.add("active");

  setTimeout(() => {
    window.location.href = `episode-${number}.html`;
  }, 800);
}

document.addEventListener("DOMContentLoaded", function () {

  const episode2 = document.getElementById("episode2");
  const episode3 = document.getElementById("episode3");
  const episode4 = document.getElementById("episode4");

  const ep1Done = localStorage.getItem("ep1Done") === "true";
  const ep2Done = localStorage.getItem("ep2Done") === "true";
  const ep3Done = localStorage.getItem("ep3Done") === "true";

  // ===== UNLOCK EPISODE 2 =====
  if (ep1Done) {
    unlockEpisode(episode2, 2);
  }

  // ===== UNLOCK EPISODE 3 =====
  if (ep1Done && ep2Done) {
    unlockEpisode(episode3, 3);
  }

  // ===== UNLOCK EPISODE 4 ====
  if (ep1Done && ep2Done && ep3Done) {
    unlockEpisode(episode4, 4);
  }

});

function unlockEpisode(card, number) {
  card.classList.remove("locked");

  const btn = card.querySelector(".btn-play");
  btn.disabled = false;
  btn.innerHTML = "▶ Play";
  btn.onclick = function () {
    playEpisode(number);
  };
}

document.getElementById("rewardBtn").classList.add("show-btn");
