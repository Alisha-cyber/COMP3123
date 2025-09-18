// employee.js
// Employee Module

let employees = [
    { id: 1, firstName: "Pritesh", lastName: "Patel", email: "pritesh@gmail.com", Salary: 5000 },
    { id: 2, firstName: "Krish",   lastName: "Lee",   email: "krish@gmail.com",   Salary: 4000 },
    { id: 3, firstName: "Racks",   lastName: "Jacson",email: "racks@gmail.com",   Salary: 5500 },
    { id: 4, firstName: "Denial",  lastName: "Roast", email: "denial@gmail.com",  Salary: 9000 }
];

// Return all employees
function getEmployees() {
    return employees;
}

// Return names only in ascending order
function getEmployeeNamesAsc() {
    return employees
        .map(e => `${e.firstName} ${e.lastName}`)
        .sort((a, b) => a.localeCompare(b));
}

// Return total salary
function getTotalSalary() {
    return employees.reduce((sum, e) => sum + e.Salary, 0);
}

// Export functions
module.exports = {
    getEmployees,
    getEmployeeNamesAsc,
    getTotalSalary
};
