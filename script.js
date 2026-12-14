// Select the profile card elements
const profileCard = document.getElementById("profileCard");
const profileImage = document.getElementById("profileImage");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");

// Select the buttons
const updateNameBtn = document.getElementById("updateNameBtn");
const updateRoleBtn = document.getElementById("updateRoleBtn");
const toggleStatusBtn = document.getElementById("toggleStatusBtn");
const changeImageBtn = document.getElementById("changeImageBtn");

// --- Task 1: Update Name and Role ---
updateNameBtn.addEventListener("click", function () {
  const newName = prompt("Enter a new name:");
  // Check that the user didn't click Cancel or submit an empty box
  if (newName) {
    profileName.textContent = newName;
  }
});

updateRoleBtn.addEventListener("click", function () {
  const newRole = prompt("Enter a new role:");
  if (newRole) {
    profileRole.textContent = newRole;
  }
});

// --- Task 2: Toggle Active Status ---
toggleStatusBtn.addEventListener("click", function () {
  profileCard.classList.toggle("active-status");
});

// --- Task 3: Change Profile Image (Bonus) ---
changeImageBtn.addEventListener("click", function () {
  const newImageUrl = prompt("Enter a new image URL:");
  if (newImageUrl) {
    profileImage.setAttribute("src", newImageUrl);
  }
});
