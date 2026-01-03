function checkPassword() {
    const input = document.getElementById("password").value.trim();
  
    if (input === "open123") {
      alert(" Door Opened!");
      window.location.href = "index1.html";
    } else {
      alert(" Wrong password. Try again!");
    }
  }

  


  