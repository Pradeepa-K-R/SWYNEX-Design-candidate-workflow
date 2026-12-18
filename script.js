
let applications = [];

async function loadApplications() {
    try {
        const response = await fetch("data/practice-data.csv");

        if (!response.ok) {
            throw new Error("Unable to load CSV file");
        }

        const data = await response.text();
        const rows = data.trim().split(/\r?\n/);

        const headers = rows[0].split(",");

        applications = rows.slice(1).map(row => {
            const values = row.split(",");
            const application = {};

            headers.forEach((header, index) => {
                application[header.trim()] =
                    values[index]?.trim() ?? "";
            });

            return application;
        });

        displayApplications();

    } catch (error) {
        showMessage("Error loading application data.", false);
        console.error(error);
    }
}

function displayApplications() {
    const table = document.getElementById("applicationTable");

    table.innerHTML = "";

    applications.forEach(app => {
        const row = document.createElement("tr");

        const fields = [
            "application_id",
            "role",
            "status",
            "submitted_date",
            "reviewer_role"
        ];

        fields.forEach(field => {
            const cell = document.createElement("td");

            if (field === "status") {
                const badge = document.createElement("span");

                badge.className = "status-badge";

                if (["open", "pending", "closed"].includes(app.status)) {
                    badge.classList.add(app.status);
                }

                badge.textContent = app.status;
                cell.appendChild(badge);
            } else {
                cell.textContent = app[field];
            }

            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

function showMessage(message, success) {
    const element = document.getElementById("message");

    element.textContent = message;
    element.className = success ? "success" : "error";
}

function updateStatus() {
    const applicationId = document
        .getElementById("applicationId")
        .value.trim();

    const role = document.getElementById("role").value;

    const newStatus = document
        .getElementById("newStatus").value;

    if (!applicationId) {
        showMessage("Application ID is required.", false);
        return;
    }

    const application = applications.find(
        app => app.application_id === applicationId
    );

    if (!application) {
        showMessage("Application not found.", false);
        return;
    }

    if (role === "viewer") {
        showMessage(
            "Permission denied: Viewer has read-only access.",
            false
        );
        return;
    }

    if (
        role === "recruiter" &&
        application.reviewer_role !== "recruiter"
    ) {
        showMessage(
            "Permission denied: Recruiter access is not assigned.",
            false
        );
        return;
    }

    const validTransition =
        (
            role === "candidate" &&
            application.status === "open" &&
            newStatus === "pending"
        ) ||
        (
            role === "recruiter" &&
            application.status === "pending" &&
            newStatus === "closed"
        );

    if (!validTransition) {
        showMessage(
            "Invalid status transition for the selected role.",
            false
        );
        return;
    }

    const oldStatus = application.status;

    application.status = newStatus;

    displayApplications();

    showMessage(
        "Application updated successfully: " +
        oldStatus + " → " + newStatus,
        true
    );
}

document.getElementById("updateBtn")
    .addEventListener("click", updateStatus);

loadApplications();
