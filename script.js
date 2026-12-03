function calculateResult() {
    // Take input from the HTML page
    var name = document.getElementById("nameInput").value;
    var m1 = Number(document.getElementById("m1Input").value);
    var m2 = Number(document.getElementById("m2Input").value);
    var m3 = Number(document.getElementById("m3Input").value);

    var total = m1 + m2 + m3;
    var per = (total / 300) * 100;

    var grade;
    if (per >= 75) {
        grade = "A";
    } else if (per >= 60) {
        grade = "B";
    } else if (per >= 40) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    console.log("--- New Calculation ---");
    console.log("Student Name: " + name);
    console.log("Total Marks: " + total);
    console.log("Percentage: " + per + "%");
    console.log("Grade: " + grade);

    if (per > 80 && m1 > 60 && m2 > 60 && m3 > 60) {
        console.log("Eligible for scholarship");
    } else {
        console.log("Not eligible for scholarship");
    }

    console.log("Even numbers from 1 to 20:");
    var sum = 0;
    for (var i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            console.log(i);
            sum = sum + i;
        }
    }
    console.log("Sum of even numbers: " + sum);
}
