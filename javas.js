
let currentUser = null;
let employees = JSON.parse(localStorage.getItem('employees')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];

function switchView(hideId, showId) {
    document.getElementById(hideId).classList.add('hidden');
    document.getElementById(showId).classList.remove('hidden');
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (users.find(u => u.email === email)) {
        alert('Email already exists!');
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please login.');
    switchView('registerSection', 'loginSection');

}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        switchView('loginSection', 'dashboardSection');
        renderEmployees();
    }
     
    else {
        alert('Invalid email or password.');
    }
}

function logout() {
    currentUser = null;
    switchView('dashboardSection', 'loginSection');
}

function renderEmployees(dataArray = employees) {
    const tbody = document.getElementById('employeeTableBody');
    tbody.innerHTML = '';

    if (dataArray.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center">No employees found.</td></tr>`;
        return;
    }

    dataArray.forEach((emp, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${emp.name}</td>
            <td>${emp.position}</td>
            <td>${emp.department}</td>
            <td class="actions">
                <button class="btn-danger" onclick="removeEmployee(${index})">Remove</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function addEmployee(event) {
    event.preventDefault();
    const name = document.getElementById('empName').value;
    const position = document.getElementById('empPosition').value;
    const department = document.getElementById('empDept').value;

    employees.push({ name, position, department });
    localStorage.setItem('employees', JSON.stringify(employees));
    
    document.getElementById('addEmployeeForm').reset();
    renderEmployees();
}

function removeEmployee(index) {
    employees.splice(index, 1);
    localStorage.setItem('employees', JSON.stringify(employees));
    renderEmployees();
}

function searchEmployee() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = employees.filter(emp => 
        emp.name.toLowerCase().includes(query) || 
        emp.position.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query)
    );
    renderEmployees(filtered);
}
