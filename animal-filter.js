const filters = document.querySelector("#animal-filters");

if (filters) {
    const buttons = filters.querySelectorAll("button[data-filter]");
    const photos = document.querySelectorAll("#animal-photos [data-animal]");
    const filterStatus = document.querySelector("#filter-status");

    function showAnimals(button) {
        const category = button.dataset.filter;
        let visibleCount = 0;
        photos.forEach((photo) => {
            photo.hidden = category !== "all" && photo.dataset.animal !== category;
            if (!photo.hidden) visibleCount += 1;
        });
        buttons.forEach((item) => {
            item.setAttribute("aria-pressed", String(item === button));
        });
        filterStatus.textContent = "Showing " + visibleCount + " photos: " + button.textContent.toLowerCase() + ".";
    }

    buttons.forEach((button) => {
        button.addEventListener("click", () => showAnimals(button));
    });
    // Native buttons support Tab, Enter, and Space. All photos remain visible without JS.
    filters.hidden = false;
    showAnimals(filters.querySelector('[data-filter="all"]'));
}
