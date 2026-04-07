document.getElementById("form").addEventListener("submit", function(e) {
 let error = document.getElementById("error");
 error.textContent = "";
 let email = document.getElementById("email").value;
 let phone = document.getElementById("phone").value;
 if (!email.includes("@")) {
   e.preventDefault();
   error.textContent = "Please enter a valid email address.";
 }
 if (!/^[0-9]{7,10}$/.test(phone)) {
   e.preventDefault();
   error.textContent = "Phone must be 7-10 digits.";
 }
});