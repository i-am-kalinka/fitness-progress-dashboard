function initializeTabs(tabButtons, tabPanels) {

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
}


// Food Search & Manual Entry & Recipes
const buttonsMain = document.querySelectorAll(".tab-button-main");
const panelsMain = document.querySelectorAll(".tab-panel-main");
initializeTabs(buttonsMain, panelsMain);

// Calculate by Weight & Total Calories
const buttonsNested = document.querySelectorAll(".tab-button-nested");
const panelsNested = document.querySelectorAll(".tab-panel-nested");
initializeTabs(buttonsNested, panelsNested);