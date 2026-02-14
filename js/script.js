const profile = document.getElementById("profile");
const loading = document.getElementById("loading");

profile.addEventListener("click", () => {
  document.body.style.transition = "opacity 0.6s ease";
  document.body.style.opacity = "0";

  setTimeout(() => {
    loading.classList.remove("hidden");
    document.body.style.opacity = "1";
  }, 600);

  setTimeout(() => {
    window.location.href = "home.html";
  }, 2000);
});
