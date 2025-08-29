const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTable");

// Load existing students from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
renderTable();


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();


// Validation for valid entries
if (name === "" || !isNaN(name)) {
  alert("Please enter a valid name (letters only).");
  return;
}

if (studentId === "" || isNaN(studentId)) {
  alert("Please enter a valid Student ID (numbers only).");
  return;
}

if (contact.length < 10 || isNaN(contact)) {
  alert("Please enter a valid contact number (at least 10 digits).");
  return;
}


  const student = { name, studentId, email, contact };
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
  form.reset();
});

// Displaying students data on table
function renderTable() {
  tableBody.innerHTML = "";
  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="border p-2">${student.name}</td>
      <td class="border p-2">${student.studentId}</td>
      <td class="border p-2">${student.email}</td>
      <td class="border p-2">${student.contact}</td>
      <td class="border p-2">
        <button class="bg-yellow-400 text-black px-2 py-1 rounded mr-2" onclick="editStudent(${index})">Edit</button>
        <button class="bg-red-500 text-white px-2 py-1 rounded" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Delete student
function deleteStudent(index) {
  if (confirm("Are you sure?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
  }
}

// Edit student
function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("studentId").value = student.studentId;
  document.getElementById("email").value = student.email;
  document.getElementById("contact").value = student.contact;

  deleteStudent(index); // Remove old entry and let user re-add
}
