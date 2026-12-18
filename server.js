const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let leaveRequests = [];

app.get("/api/leave-requests", (req, res) => {
res.json(leaveRequests);
});

app.post("/api/leave-requests", (req, res) => {
const {
employeeid,
employeeName,
department,
leaveType,
startDate,
endDate,
reason
} = req.body;

if (!employeeid || !leaveType || !startDate || !endDate || !reason) {
    return res.status(400).json({
        message: "Missing required fields"
    });
}

const newRequest = {
    id: Date.now(),
    employeeid,
    employeeName,
    department,
    leaveType,
    startDate,
    endDate,
    reason,
    status: "Pending",
    rejectionReason: ""
};

leaveRequests.push(newRequest);

res.status(201).json({
    message: "Leave request created successfully",
    request: newRequest
});
});

app.put("/api/leave-requests/:id/status", (req, res) => {
const { status, rejectionReason } = req.body;

if (!["Approved", "Rejected"].includes(status)) {
    return res.status(400).json({
        message: "Invalid status"
    });
}

const request = leaveRequests.find(
    r => r.id.toString() === req.params.id
);

if (!request) {
    return res.status(404).json({
        message: "Leave request not found"
    });
}

request.status = status;
request.rejectionReason = rejectionReason || "";

res.json({
    message: "Leave request status updated successfully",
    request
});
});

const PORT = 3000;

app.get("/", (req, res) => {
res.send("Leave Employee System API is running!");
});

app.listen(PORT, () => {
console.log("Server is running on http://localhost:3000");
});
