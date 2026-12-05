// =====================================
// Employee Module
// =====================================

// Get employees from LocalStorage
function getEmployees() {
    return JSON.parse(localStorage.getItem("employees")) || [];
}

// Get leave requests from LocalStorage
function getRequests() {
    return JSON.parse(localStorage.getItem("leaveRequests")) || [];
}

// Save leave requests without deleting old requests
function saveRequests(requests) {
    localStorage.setItem("leaveRequests", JSON.stringify(requests));
}

// Get selected employee ID
function getCurrentEmployeeId() {
    return localStorage.getItem("currentEmployeeId") || "1";
}

// Populate employee list in the request form
function loadEmployees() {
    const employeeSelect = document.getElementById("employeeName");

    if (!employeeSelect) return;

    const employees = getEmployees();

    employeeSelect.innerHTML =
        '<option value="">اختر اسم الموظف</option>';

    employees.forEach(employee => {
        const option = document.createElement("option");

        option.value = employee.id;
        option.textContent = employee.name;

        employeeSelect.appendChild(option);
    });

    const currentId = getCurrentEmployeeId();

    if (employees.some(employee =>
        String(employee.id) === String(currentId)
    )) {
        employeeSelect.value = currentId;
    }

    employeeSelect.addEventListener("change", function () {
        localStorage.setItem("currentEmployeeId", this.value);
    });
}

// Load employees when the page starts
document.addEventListener("DOMContentLoaded", function () {
    loadEmployees();
});
// =====================================
// Submit Leave Request
// =====================================

function submitLeaveRequest(event) {
    event.preventDefault();

    const employeeId = document.getElementById("employeeName").value;
    const leaveType = document.getElementById("leaveType").value;
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const reason = document.getElementById("reason").value.trim();

    // Check required fields
    if (!employeeId || !leaveType || !startDate || !endDate || !reason) {
        alert("يرجى تعبئة جميع الحقول المطلوبة.");
        return;
    }

    // Validate dates
    if (new Date(endDate) < new Date(startDate)) {
        alert("تاريخ نهاية الإجازة لا يمكن أن يكون قبل تاريخ البداية.");
        return;
    }

    const employees = getEmployees();

    const employee = employees.find(emp =>
        String(emp.id) === String(employeeId)
    );

    if (!employee) {
        alert("لم يتم العثور على بيانات الموظف.");
        return;
    }

    // Get existing requests without deleting them
    const requests = getRequests();

    // Generate a unique request ID
    const newId = requests.reduce(
        (max, request) => Math.max(max, Number(request.id) || 0),
        0
    ) + 1;

    // Create new request using manager data structure
    const newRequest = {
        id: newId,
        employeeId: employee.id,
        employeeName: employee.name,
        department: employee.department,
        leaveType: leaveType,
        startDate: startDate,
        endDate: endDate,
        reason: reason,
        status: "Pending",
        rejectionReason: ""
    };

    // Add new request without removing old requests
    requests.push(newRequest);

    // Save to shared LocalStorage
    saveRequests(requests);

    alert("تم إرسال طلب الإجازة بنجاح!");

    document.getElementById("leaveForm").reset();

    loadEmployees();
}

// Connect form to submit function
document.addEventListener("DOMContentLoaded", function () {
    const leaveForm = document.getElementById("leaveForm");

    if (leaveForm) {
        leaveForm.addEventListener("submit", submitLeaveRequest);
    }
});
// =====================================
// Employee Dashboard
// =====================================

function displayEmployeeDashboard() {

    const balanceElement = document.getElementById("leaveBalance");
    const requestsTable = document.getElementById("employeeRequests");

    // Stop if this is not the employee dashboard
    if (!balanceElement || !requestsTable) return;

    const employeeId = getCurrentEmployeeId();

    const employees = getEmployees();

    const employee = employees.find(emp =>
        String(emp.id) === String(employeeId)
    );

    if (!employee) {
        balanceElement.textContent = "غير متوفر";
        requestsTable.innerHTML = `
            <tr>
                <td colspan="4">لم يتم العثور على بيانات الموظف.</td>
            </tr>
        `;
        return;
    }

    // Display employee leave balance
    balanceElement.textContent = employee.leaveBalance;

    // Get requests belonging to this employee
    const requests = getRequests();

    const employeeRequests = requests.filter(request =>
        String(request.employeeId) === String(employee.id)
    );

    requestsTable.innerHTML = "";

    if (employeeRequests.length === 0) {
        requestsTable.innerHTML = `
            <tr>
                <td colspan="4">لا توجد طلبات إجازة حتى الآن.</td>
            </tr>
        `;
        return;
    }

    employeeRequests.forEach(request => {

        const row = document.createElement("tr");

        const status = request.status || "Pending";

        row.innerHTML = `
            <td>${request.leaveType}</td>
            <td>${request.startDate}</td>
            <td>${request.endDate}</td>
            <td>
                <span class="status status-${status.toLowerCase()}">
                    ${status}
                </span>
            </td>
        `;

        requestsTable.appendChild(row);
    });
}

// Load employee dashboard
document.addEventListener("DOMContentLoaded", function () {
    displayEmployeeDashboard();
});