// Select the form, table body, status message, and student counter from the page.
const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const formMessage = document.getElementById("formMessage");
const studentCount = document.getElementById("studentCount");

// to track the total number of students added to the table
let totalStudents = 0;

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!studentForm.checkValidity()) {
    studentForm.reportValidity();
    return;
  }

  // Read the selected gender and the values entered in each form field.
  const formData = new FormData(studentForm);
  const student = {
    firstName: formData.get("firstName").trim(),
    lastName: formData.get("lastName").trim(),
    email: formData.get("email").trim(),
    address: formData.get("address").trim(),
    pincode: formData.get("pincode").trim(),
    gender: formData.get("gender"),
    state: formData.get("state").trim(),
    country: formData.get("country").trim()
  };

  // Remove the placeholder row when the first student is added.
  const emptyRow = document.getElementById("emptyRow");
  if (emptyRow) {
    emptyRow.remove();
  }

  // Create a new table row and safely add each submitted value as text.
  // Using textContent prevents user-entered text from being interpreted as HTML.
  const newRow = document.createElement("tr");
  const studentValues = [
    student.firstName,
    student.lastName,
    student.email,
    student.address,
    student.pincode,
    student.gender,
    student.state,
    student.country
  ];

  studentValues.forEach(function (value) {
    const cell = document.createElement("td");
    cell.textContent = value;
    newRow.appendChild(cell);
  });

  // Add the completed row to the table without reloading the page.
  studentTableBody.appendChild(newRow);

  //to update the student count and display it in the page.
  totalStudents += 1;
  studentCount.textContent =
    totalStudents === 1 ? "1 student" : `${totalStudents} students`;

  // Reset all form fields, including the selected gender radio button.
  studentForm.reset();

  // Show a short confirmation message to the user.
  formMessage.textContent = "Student added successfully. You can enter another record.";
});

// clear the confirmation message.
studentForm.addEventListener("input", function () {
  formMessage.textContent = "";
});
