// Shows the visitor's current local time next to the dot
function updateTime() {
  document.getElementById("time").textContent =
    new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

updateTime();
setInterval(updateTime, 1000);
