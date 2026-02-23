chrome.devtools.panels.create(
  "Advanced Net",
  "", // No icon for now
  "panel.html",
  (panel) => {
    console.log("Panel created", panel);
  }
);
