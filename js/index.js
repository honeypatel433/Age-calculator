function calculateAge() {

    let dob = document.getElementById("dob").value;

    if (!dob) {
        alert("enter your date of birth");
        return;
    }
  
    let birthdate = new Date(dob);
    let today = new Date();

     if (birthdate > today) {
        alert("Date of birth cannot be in the future");
        return;
    }
    
    let year = today.getFullYear() - birthdate.getFullYear() - 1;
  

    document.getElementById("result").innerHTML = `Your Age Is ${year} Years Old`
}
