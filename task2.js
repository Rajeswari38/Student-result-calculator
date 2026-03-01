function calculateResult() {

    let name = document.getElementById("studentName").value;
    let s1 = Number(document.getElementById("sub1").value);
    let s2 = Number(document.getElementById("sub2").value);
    let s3 = Number(document.getElementById("sub3").value);
    let s4 = Number(document.getElementById("sub4").value);
    let s5 = Number(document.getElementById("sub5").value);

    if (name === "" || s1 === 0 || s2 === 0 || s3 === 0 || s4 === 0 || s5 === 0) {
        document.getElementById("result").innerHTML = "Please fill all fields correctly!";
        return;
    }

    let total = s1 + s2 + s3 + s4 + s5;
    let percentage = total / 5;
    let grade = "";

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 75) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =
        "Name: " + name + "<br>" +
        "Total Marks: " + total + "<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade;
}