document.getElementById("dob").max = new Date().toISOString().split("T")[0];

function calculateAge() {
    let dob = document.getElementById("dob").value;

    if (!dob) {
        alert("Please enter your date of birth");
        return;
    }

    let birthdate = new Date(dob);
    let today = new Date();

    birthdate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (birthdate > today) {
        alert("Birthdate cannot be in the future");
        document.getElementById("result").innerHTML = "";
        return;
    }

    let ageYears = today.getFullYear() - birthdate.getFullYear();

    let thisYearBirthday = new Date(
        today.getFullYear(),
        birthdate.getMonth(),
        birthdate.getDate()
    );

    if (today < thisYearBirthday) {
        ageYears--;
    }

    if (ageYears < 0) ageYears = 0;

    document.getElementById("result").innerHTML =
        `You are ${ageYears} years old`;
}
