// 1. A button visibly changes text.
const tipButton = document.querySelector("#tip-button");
const tipText = document.querySelector("#homestead-tip");

const tips = [
    "Check that the animals have fresh water.",
    "Collect eggs and check the nesting boxes.",
    "Keep a record of feed and supply costs."
];

let nextTipIndex = 0;

tipButton.addEventListener("click", () => {
    tipText.textContent = tips[nextTipIndex];
    nextTipIndex = (nextTipIndex + 1) % tips.length;
});

// 2. Typing changes the preview's text and CSS class.
const choreInput = document.querySelector("#chore-input");
const chorePreview = document.querySelector("#chore-preview");
const choreStatus = document.querySelector("#chore-status");

choreInput.addEventListener("input", () => {
    const choreText = choreInput.value.trim();

    chorePreview.textContent =
        choreText || "Your chore preview appears here.";

    chorePreview.classList.toggle("is-ready", choreText.length > 0);

    choreInput.removeAttribute("aria-invalid");
    choreStatus.textContent = "";
});

// 3. Create and add list items, with a remove button.
const choreForm = document.querySelector("#chore-form");
const choreList = document.querySelector("#chore-list");

choreForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const choreText = choreInput.value.trim();

    if (!choreText) {
        choreStatus.textContent = "Please enter a chore first.";
        choreInput.setAttribute("aria-invalid", "true");
        choreInput.focus();
        return;
    }

    const listItem = document.createElement("li");
    const choreLabel = document.createElement("span");
    const removeButton = document.createElement("button");

    choreLabel.textContent = choreText;
    removeButton.textContent = "Remove";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${choreText}`);

    removeButton.addEventListener("click", () => {
        listItem.remove();
        choreStatus.textContent = `Removed: ${choreText}`;
        choreInput.focus();
    });

    listItem.appendChild(choreLabel);
    listItem.appendChild(removeButton);
    choreList.appendChild(listItem);

    choreInput.value = "";
    chorePreview.textContent = "Your chore preview appears here.";
    chorePreview.classList.remove("is-ready");
    choreStatus.textContent = `Added: ${choreText}`;
    choreInput.focus();
});
