const form = document.querySelector("#contact-form");

if (form) {
    const fields = [
        { input: document.querySelector("#name"), error: document.querySelector("#name-error"), label: "Name" },
        { input: document.querySelector("#email"), error: document.querySelector("#email-error"), label: "Email address" },
        { input: document.querySelector("#message"), error: document.querySelector("#message-error"), label: "Message" }
    ];
    const summary = document.querySelector("#error-summary");
    const status = document.querySelector("#form-status");

    function messageFor(field) {
        const value = field.input.value.trim();
        if (!value) return `${field.label} is required.`;
        if (field.input.type === "email" && !field.input.validity.valid) return "Enter a valid email address, such as name@example.com.";
        return "";
    }

    function validate(field) {
        const message = messageFor(field);
        field.error.textContent = message;
        field.input.setAttribute("aria-invalid", String(Boolean(message)));
        return message;
    }

    let submitted = false;

    function renderSummary() {
        const errors = fields.filter((field) => field.error.textContent);
        summary.replaceChildren();
        if (!errors.length) return false;

        const heading = document.createElement("h3");
        heading.textContent = "Please correct these fields";
        const list = document.createElement("ul");
        errors.forEach((field) => {
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = "#" + field.input.id;
            link.textContent = field.error.textContent;
            link.addEventListener("click", (event) => {
                event.preventDefault();
                field.input.focus();
            });
            item.append(link);
            list.append(item);
        });
        summary.append(heading, list);
        return true;
    }

    fields.forEach((field) => {
        field.input.addEventListener("input", () => {
            if (submitted) {
                validate(field);
                renderSummary();
            }
            status.textContent = "";
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        submitted = true;
        fields.forEach(validate);
        status.textContent = "";

        if (renderSummary()) {
            summary.focus();
            return;
        }

        status.textContent = "All fields look good. This demonstration does not send or store messages.";
    });
}
