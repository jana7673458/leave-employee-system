// قراءة بيانات الموظفين من قاعدة البيانات
function getEmployees() {
return JSON.parse(localStorage.getItem("employees")) || [];
}

// قراءة طلبات الإجازات من قاعدة البيانات المشتركة
function getRequests() {
return JSON.parse(localStorage.getItem("leaveRequests")) || [];
}

// تحديث الإحصائيات
function updateStatistics(requests) {
document.getElementById("totalRequests").textContent = requests.length;

document.getElementById("pendingRequests").textContent =
    requests.filter(request => request.status === "Pending").length;

document.getElementById("approvedRequests").textContent =
    requests.filter(request => request.status === "Approved").length;

document.getElementById("rejectedRequests").textContent =
    requests.filter(request => request.status === "Rejected").length;
}

// عرض حالة الطلب
function getStatusText(status) {
if (status === "Pending") return "معلق";
if (status === "Approved") return "مقبول";
if (status === "Rejected") return "مرفوض";
return status || "غير محدد";
}

// إنشاء خلية آمنة للجدول
function createCell(value) {
const cell = document.createElement("td");
cell.textContent = value || "-";
return cell;
}

// عرض جميع الطلبات
function displayRequests() {
const requests = getRequests();
const employees = getEmployees();

const filter = document.getElementById("statusFilter").value;
const table = document.getElementById("requestsTable");
const emptyMessage = document.getElementById("emptyMessage");

// تحديث الإحصائيات لجميع الطلبات
updateStatistics(requests);

// تطبيق التصفية
const filteredRequests = filter === "All"
    ? requests
    : requests.filter(request => request.status === filter);

table.innerHTML = "";

if (filteredRequests.length === 0) {
    emptyMessage.hidden = false;
    return;
}

emptyMessage.hidden = true;

filteredRequests.forEach(request => {
    const row = document.createElement("tr");

    const employee = employees.find(
        emp => String(emp.id) === String(request.employeeId)
    );

    const employeeName = request.employeeName ||
        (employee ? employee.name : "-");

    row.appendChild(createCell(request.id));
    row.appendChild(createCell(employeeName));
    row.appendChild(createCell(request.leaveType));
    row.appendChild(createCell(request.startDate));
    row.appendChild(createCell(request.endDate));
    row.appendChild(createCell(request.reason));

    const statusCell = document.createElement("td");
    const statusSpan = document.createElement("span");

    statusSpan.className = "status status-" +
        String(request.status || "").toLowerCase();

    statusSpan.textContent = getStatusText(request.status);

    statusCell.appendChild(statusSpan);
    row.appendChild(statusCell);

    table.appendChild(row);
});
}

// تشغيل لوحة الموارد البشرية
document.addEventListener("DOMContentLoaded", function () {

// عرض البيانات عند فتح الصفحة
displayRequests();

// التصفية حسب الحالة
document.getElementById("statusFilter")
    .addEventListener("change", displayRequests);

// تحديث البيانات عند تغييرها من صفحة أخرى
window.addEventListener("storage", function (event) {
    if (event.key === "leaveRequests" || event.key === null) {
        displayRequests();
    }
});

// تحديث البيانات عند الرجوع إلى الصفحة
window.addEventListener("focus", displayRequests);

// تحديث دوري للتأكد من ظهور آخر التغييرات
setInterval(displayRequests, 2000);
});