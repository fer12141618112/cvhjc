document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".bar i").forEach(bar => {
    bar.style.width = bar.dataset.progress + "%";
  });
});
