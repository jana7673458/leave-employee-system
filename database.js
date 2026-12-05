// =====================================
// Employee Leave Request System
// Mock Database
// =====================================

// Sample Employees
const employees = [
    {
        id: 1,
        name: "Aya Ahmed",
        department: "IT",
        email: "aya@example.com",
        leaveBalance: 21
    },
    {
        id: 2,
        name: "Sara Ali",
        department: "HR",
        email: "sara@example.com",
        leaveBalance: 18
    },
    {
        id: 3,
        name: "Lana Khaled",
        department: "Finance",
        email: "lana@example.com",
        leaveBalance: 15
    },
    {
        id: 4,
        name: "Omar Hassan",
        department: "Marketing",
        email: "omar@example.com",
        leaveBalance: 20
    },
    {
        id: 5,
        name: "Noor Sami",
        department: "IT",
        email: "noor@example.com",
        leaveBalance: 25
    }
];

// Sample Leave Requests
const leaveRequests = [
    {
        id: 1,
        employeeId: 1,
        employeeName: "Aya Ahmed",
        department: "IT",
        leaveType: "Annual Leave",
        startDate: "2026-12-05",
        endDate: "2026-12-08",
        reason: "Personal reasons",
        status: "Pending",
        rejectionReason: ""
    },

    {
        id: 2,
        employeeId: 2,
        employeeName: "Sara Ali",
        department: "HR",
        leaveType: "Sick Leave",
        startDate: "2026-12-03",
        endDate: "2026-12-04",
        reason: "Medical appointment",
        status: "Pending",
        rejectionReason: ""
    },

    {
        id: 3,
        employeeId: 3,
        employeeName: "Lana Khaled",
        department: "Finance",
        leaveType: "Annual Leave",
        startDate: "2026-11-20",
        endDate: "2026-11-23",
        reason: "Family vacation",
        status: "Approved",
        rejectionReason: ""
    },

    {
        id: 4,
        employeeId: 4,
        employeeName: "Omar Hassan",
        department: "Marketing",
        leaveType: "Emergency Leave",
        startDate: "2026-12-07",
        endDate: "2026-12-08",
        reason: "Family emergency",
        status: "Rejected",
        rejectionReason: "Insufficient team coverage"
    },

    {
        id: 5,
        employeeId: 5,
        employeeName: "Noor Sami",
        department: "IT",
        leaveType: "Annual Leave",
        startDate: "2026-12-15",
        endDate: "2026-12-18",
        reason: "Travel",
        status: "Pending",
        rejectionReason: ""
    },

    {
        id: 6,
        employeeId: 1,
        employeeName: "Aya Ahmed",
        department: "IT",
        leaveType: "Sick Leave",
        startDate: "2026-10-10",
        endDate: "2026-10-11",
        reason: "Health reasons",
        status: "Approved",
        rejectionReason: ""
    }
];

// Initialize Mock Database
function initializeDatabase() {

    if (localStorage.getItem("employees") === null) {
        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );
    }

    if (localStorage.getItem("leaveRequests") === null) {
        localStorage.setItem(
            "leaveRequests",
            JSON.stringify(leaveRequests)
        );
    }

    console.log("Mock Database Initialized Successfully!");
}

// Reset Database (For Testing)
function resetDatabase() {

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    localStorage.setItem(
        "leaveRequests",
        JSON.stringify(leaveRequests)
    );

    alert("Database reset successfully!");

    location.reload();
}

// Run Database
initializeDatabase();