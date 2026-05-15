function showAlert(){
  alert("Welcome to Madhuri's Portfolio!");
}

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
  e.preventDefault();
  alert("Message sent successfully!");
});
