// modal.js
function openGlobalModal(type, title, onSubmit, size) {
    const modal = new bootstrap.Modal(document.getElementById("globalModal"));

    // Set title
    document.getElementById("globalModalLabel").textContent = title;

    const form = document.getElementById("globalModalForm");
    form.reset();

    // Hide all type-specific fields
    form.querySelectorAll('[class^="field-"]').forEach(el => el.style.display = "none");

    // Show always-visible fields
    form.querySelectorAll('.field-common').forEach(el => el.style.display = "block");

    // Show fields based on modal type
    if (type === "user") {
        form.querySelectorAll('.field-user').forEach(el => el.style.display = "block");
    } else if (type === "company") {
        form.querySelectorAll('.field-company').forEach(el => el.style.display = "block");
    }

    // Dynamically set modal size
    const dialog = document.getElementById("globalModalDialog");
    dialog.classList.remove("modal-sm", "modal-lg", "modal-xl");
    if (size) dialog.classList.add(size);

    // Set submit handler
    form.onsubmit = (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        onSubmit(data);
        modal.hide();
    };

    modal.show();
}
