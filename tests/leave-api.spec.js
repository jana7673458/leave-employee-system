const { test, expect } = require('@playwright/test');

test('API - Add a new leave request', async ({ request }) => {
    const response = await request.post('/api/leave-requests', {
        data: {
            employeeid: 1,
            employeeName: 'Aya Ahmed',
            department: 'IT',
            leaveType: 'Annual Leave',
            startDate: '2027-01-10',
            endDate: '2027-01-12',
            reason: 'Family vacation'
        }
    });

    expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data.request.leaveType).toBe('Annual Leave');
    expect(data.request.status).toBe('Pending');
});

test('API - Get all leave requests', async ({ request }) => {
    const response = await request.get('/api/leave-requests');

    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
});
