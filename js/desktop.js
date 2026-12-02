document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("start-button");
  const startMenu = document.getElementById("start-menu");

  startButton.addEventListener("click", () => {
    startMenu.classList.toggle("open");
  });

  // Close the menu whenever any item inside it is clicked
  startMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) startMenu.classList.remove("open");
  });

  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
      startMenu.classList.remove("open");
    }
  });
});

// Fake openWindow function for placeholder (can upgrade later)
function openWindow(appName) {
  if (appName === 'debugger') { openDebugger(); return; }
  window.open(`programs/${appName}/`, '_blank');
}
