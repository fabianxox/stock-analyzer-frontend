const $ = (selector) => document.querySelector(selector);

// Modal open/close
$("#openHelp").addEventListener("click", () => {
  $("#helpModal").style.display = "flex";
});
$("#closeHelp").addEventListener("click", () => {
  $("#helpModal").style.display = "none";
});

// Save data
$("#saveSession").addEventListener("click", () => {
  const inputs = document.querySelectorAll(".form-section input");
  const data = {};
  inputs.forEach((input) => {
    data[input.id] = input.value;
  });
  localStorage.setItem("stockAnalyzerData", JSON.stringify(data));
  alert("Session saved!");
});

// Load data
$("#loadSession").addEventListener("click", () => {
  const saved = localStorage.getItem("stockAnalyzerData");
  if (!saved) {
    alert("No saved data found!");
    return;
  }
  const data = JSON.parse(saved);
  Object.keys(data).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = data[id];
  });
  alert("Session loaded!");
});

// Clear storage
$("#clearSession").addEventListener("click", () => {
  localStorage.removeItem("stockAnalyzerData");
  alert("Saved data cleared!");
});
