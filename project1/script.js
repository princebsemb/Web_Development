
// Get HTML elements
const jobForm = document.getElementById("jobForm");
const company = document.getElementById("company");
const position = document.getElementById("position");
const date = document.getElementById("date");
const status = document.getElementById("status");
const jobList = document.getElementById("jobList");

const search = document.getElementById("search");
const filterStatus = document.getElementById("filterStatus");
const submitBtn = document.getElementById("submitBtn");
const editId = document.getElementById("editId");

// Load saved data from Local Storage
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

// Save data in Local Storage
function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

// Display applications
function displayJobs() {

    jobList.innerHTML = "";

    const searchText = search.value.toLowerCase();
    const selectedStatus = filterStatus.value;

    const filteredJobs = jobs.filter(job => {

        const matchesSearch =
            job.company.toLowerCase().includes(searchText) ||
            job.position.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            job.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    filteredJobs.forEach(job => {

        const row = document.createElement("tr");

        const companyCell = document.createElement("td");
        companyCell.textContent = job.company;

        const positionCell = document.createElement("td");
        positionCell.textContent = job.position;

        const dateCell = document.createElement("td");
        dateCell.textContent = job.date;

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = "status";
        badge.textContent = job.status;
        statusCell.appendChild(badge);

        const actionCell = document.createElement("td");
        const actions = document.createElement("div");
        actions.className = "actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editJob(job.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteJob(job.id));

        actions.append(editButton, deleteButton);
        actionCell.appendChild(actions);

        row.append(
            companyCell,
            positionCell,
            dateCell,
            statusCell,
            actionCell
        );

        jobList.appendChild(row);
    });

    document.getElementById("emptyMessage").style.display =
        filteredJobs.length === 0 ? "block" : "none";

    updateStats();
}

// Add or update application
jobForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const jobData = {
        id: editId.value || Date.now(),
        company: company.value.trim(),
        position: position.value.trim(),
        date: date.value,
        status: status.value
    };

    if (!jobData.company || !jobData.position || !jobData.date) {
        alert("Please fill all fields");
        return;
    }

    if (editId.value) {

        jobs = jobs.map(job =>
            job.id == editId.value ? jobData : job
        );

    } else {

        jobs.push(jobData);
    }

    saveJobs();
    displayJobs();

    jobForm.reset();
    editId.value = "";
    submitBtn.textContent = "Add Application";
});

// Edit application
function editJob(id) {

    const job = jobs.find(job => job.id == id);

    if (!job) return;

    company.value = job.company;
    position.value = job.position;
    date.value = job.date;
    status.value = job.status;

    editId.value = job.id;

    submitBtn.textContent = "Update Application";

    jobForm.scrollIntoView({ behavior: "smooth" });
}

// Delete application
function deleteJob(id) {

    if (confirm("Are you sure you want to delete this application?")) {

        jobs = jobs.filter(job => job.id != id);

        saveJobs();
        displayJobs();
    }
}

// Update dashboard statistics
function updateStats() {

    document.getElementById("totalCount").textContent =
        jobs.length;

    document.getElementById("appliedCount").textContent =
        jobs.filter(job => job.status === "Applied").length;

    document.getElementById("interviewCount").textContent =
        jobs.filter(job => job.status === "Interview").length;

    document.getElementById("offerCount").textContent =
        jobs.filter(job => job.status === "Offer").length;
}

// Search applications
search.addEventListener("input", displayJobs);

// Filter applications
filterStatus.addEventListener("change", displayJobs);

// Initial display
displayJobs();
