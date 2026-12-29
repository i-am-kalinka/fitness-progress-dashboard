// A general tab-switching algorithm
// Makes adding more tabs in the future easier, since only change in the HTML is needed

// Returns a static NodeList containing all elements that match the CSS selector
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

for (const button of tabButtons) {
    button.addEventListener("click", () => {

        // Hide all tab panels
        for (const panel of tabPanels) {
            panel.hidden = true;
        }
        // Make all buttons inactive
        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        const targetPanel = document.getElementById(button.dataset.target);
        // Make the clicked button active and reveal its panel
        targetPanel.hidden = false;
        button.classList.add("active");
    });
}

// Select the first button & panel as the initial view
for (const panel of tabPanels) {
    panel.hidden = true;
}
tabButtons[0].classList.add("active");
tabPanels[0].hidden = false;