// Scroll to product section
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// Open Modals
function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}
function openSignup() {
  document.getElementById("signupModal").style.display = "block";
}

// Close Modal
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Close modal if clicked outside
window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// Add to Cart button action
const cartButtons = document.querySelectorAll(".product-card button");
cartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Item added to cart 🛒");
  });
});
