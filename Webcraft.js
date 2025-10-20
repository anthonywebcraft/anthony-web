// Smooth button effect
document.getElementById("hireBtn").addEventListener("click", () => {
  alert("🚀 Thanks for reaching out! Let's build something amazing together.");
});

// Contact form action
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  alert(`Thank you ${name}! Your message has been sent ✅`);
});