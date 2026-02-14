const storyText = `
It started from a game. Nothing serious. Just small talks about the game itself.

At first, that was all it was supposed to be. But somehow, the conversations slowly changed. From the game… to things I usually kept to myself.

I don’t even know why she decided to listen.
Or why she kept asking if I was okay.

But if she hadn’t started talking to me that night,
I think I would’ve gone back to being alone again.

What made it different wasn’t anything big.
It was the way she talked. Her calm responses.
How easy everything felt.

Talking to her felt… comfortable.
So comfortable that the night quietly turned into morning.

I never expected someone so distant,
someone who was almost a stranger,
to become someone this close to me.
`;

let index = 0;
const speed = 35;

function typeEffect() {
  const textBox = document.getElementById("storyText");
  const continueBtn = document.getElementById("continueBtn");

  if (index < storyText.length) {
    textBox.innerHTML += storyText.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  } else {
    // Show continue button after typing done
    continueBtn.classList.add("btn-show");
  }
}

document.getElementById("continueBtn").addEventListener("click", function () {
  localStorage.setItem("ep1Done", "true");
  window.location.href = "episodes.html";
});

window.onload = typeEffect;
