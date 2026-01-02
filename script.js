// Access form and table
const form = document.forms["main-form"];
const table = document.getElementById("output_table");
const tableBody = table.tBodies[0];

// --------------------
// Empty-field validation
// --------------------
function validateData(data) {
  for (const key in data) {
    const value = data[key];

    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0)
    ) {
      return false;
    }
  }
  return true;
}

// --------------------
// Data type validation
// --------------------
function validateDataType(data) {
  // Age
  const age = Number(data.age);
  if (isNaN(age) || age < 1 || age > 120) {
    alert("Age must be between 1 and 120");
    return false;
  }

  // Phone number (10 digits)
  if (!/^[0-9]{10}$/.test(data.phone)) {
    alert("Phone number must be exactly 10 digits");
    return false;
  }

  // Email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    alert("Invalid email address");
    return false;
  }

  return true;
}

// --------------------
// Submit handler
// --------------------
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Collect tech stack
  const techStack = [];
  form
    .querySelectorAll('input[name="techstack[]"]:checked')
    .forEach((cb) => techStack.push(cb.value));

  // Gender
  const genderEl = form.querySelector('input[name="gender"]:checked');

  // Build data object
  const data = {
    name: form.querySelector('input[type="text"]').value,
    email: form.querySelector('input[type="email"]').value,
    age: form.querySelector('input[type="number"]').value,
    phone: form.querySelector('input[type="tel"]').value,
    country: form.querySelector("select").value,
    gender: genderEl ? genderEl.value : "",
    techStack: techStack,
    address: form.querySelector("textarea").value,
  };

  // Empty validation
  if (!validateData(data)) {
    alert("Please fill all fields.");
    return;
  }

  // Type validation
  if (!validateDataType(data)) return;

  // Add row to table
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${data.name}</td>
    <td>${data.email}</td>
    <td>${data.age}</td>
    <td>${data.phone}</td>
    <td>${data.country}</td>
    <td>${data.gender}</td>
    <td>${data.techStack.join(", ")}</td>
    <td>${data.address}</td>
  `;

  tableBody.appendChild(row);

  // Reset form
  form.reset();
});
