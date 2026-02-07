const openModalButton = document.getElementById("openModal");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalButton = document.getElementById("closeModal");
const form = document.getElementById("userForm");

function openModal() {
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

openModalButton.addEventListener("click", openModal);
closeModalButton.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", function (event) {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modalOverlay.classList.contains("active")) {
    closeModal();
  }
});

// ====== Работа с формой ======
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  const userData = { name, email, phone };

  localStorage.setItem("userData", JSON.stringify(userData));

  alert("Данные сохранены!");
  closeModal();
});

function showUserData() {
  const data = localStorage.getItem("userData");
  if (data) {
    const user = JSON.parse(data);
    alert(`Имя: ${user.name}\nEmail: ${user.email}\nТелефон: ${user.phone}`);
  } else {
    alert("Нет сохранённых данных");
  }
}
