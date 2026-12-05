// Get requests from LocalStorage
function getRequests() {
    return JSON.parse(localStorage.getItem("leaveRequests")) || [];
}

// Save requests to LocalStorage
function saveRequests(requests) {
    localStorage.setItem("leaveRequests", JSON.stringify(requests));
}

// Display requests
function displayRequests() {
    const tableBody = document.getElementById("requestsTable");
    const requests = getRequests();
    const table = document.getElementById("requestsTable");

    table.innerHTML = "";

   const filter = document.getElementById("statusFilter");

const selectedStatus = filter ? filter.value : "All";

const filteredByStatus = selectedStatus === "All"
    ? requests
    : requests.filter(request =>
        (request.status || "Pending") === selectedStatus
    );

const searchInput = document.getElementById("searchInput");
const searchText = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

const filteredRequests = filteredByStatus.filter(request =>
    (request.employeeName || "").toLowerCase().includes(searchText)
);
if (filteredRequests.length === 0) {
    tableBody.innerHTML = `
        <tr>
            <td colspan="7" style="text-align: center;">
                No leave requests found.
            </td>
        </tr>
    `;
    return;
}
filteredRequests.forEach(request => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${request.employeeName || "Unknown"}</td>
            <td>${request.leaveType || "-"}</td>
            <td>${request.startDate || "-"}</td>
            <td>${request.endDate || "-"}</td>
            <td>${request.reason || "-"}</td>
            <td>
    <span class="status status-${(request.status || "Pending").toLowerCase()}">
        ${request.status || "Pending"}
    </span>
</td>
            <td>
                ${
                    (request.status || "Pending") === "Pending"
                    ? `
                        <button class="action-btn approve-btn"
    onclick="approveRequest('${request.id}')">
    Approve
</button>

<button class="action-btn reject-btn"
    onclick="rejectRequest('${request.id}')">
    Reject
</button>
                    `
                    : "Completed"
                }
            </td>
        `;

        table.appendChild(row);
    });

    updateStatistics(requests);
}

// Update statistics
function updateStatistics(requests) {

    document.getElementById("totalRequests").textContent =
        requests.length;

    document.getElementById("pendingRequests").textContent =
        requests.filter(r => (r.status || "Pending") === "Pending").length;

    document.getElementById("approvedRequests").textContent =
        requests.filter(r => r.status === "Approved").length;

    document.getElementById("rejectedRequests").textContent =
        requests.filter(r => r.status === "Rejected").length;
}

// Approve request
function approveRequest(id) {

    let requests = getRequests();

    requests = requests.map(request => {

        if (String(request.id) === String(id)) {
            return {
                ...request,
                status: "Approved"
            };
        }

        return request;
    });

    saveRequests(requests);

    displayRequests();

    alert("Request approved successfully!");
}

// Reject request
function rejectRequest(id) {

    const reason = prompt("Enter rejection reason:");

    if (!reason || !reason.trim()) {
        alert("Please enter a rejection reason.");
        return;
    }

    let requests = getRequests();

    requests = requests.map(request => {

        if (String(request.id) === String(id)) {
            return {
                ...request,
                status: "Rejected",
                rejectionReason: reason.trim()
            };
        }

        return request;
    });

    saveRequests(requests);

    displayRequests();

    alert("Request rejected successfully!");
}

// Logout
function logout() {
    alert("You have logged out.");
}

// Load requests when page opens
document.addEventListener("DOMContentLoaded", displayRequests);
document.getElementById("statusFilter")
    .addEventListener("change", displayRequests);
    const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", displayRequests);
}