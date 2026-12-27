
const totalMarks = 500;

// Array of Objects
const students = [
    {
        name: "Hassan",
        scienceMarks: 90,
        englishMarks: 85,
        mathsMarks: 88,
        physicsMarks: 92,
        computerMarks: 98,
    },
    {
        name: "Dayyan",
        scienceMarks: 75,
        englishMarks: 80,
        mathsMarks: 70,
        physicsMarks: 78,
        computerMarks: 85,
    },
    {
        name: "Abdullah",
        scienceMarks: 65,
        englishMarks: 72,
        mathsMarks: 68,
        physicsMarks: 70,
        computerMarks: 80,
    },
    {
        name: "Anas",
        scienceMarks: 55,
        englishMarks: 60,
        mathsMarks: 58,
        physicsMarks: 62,
        computerMarks: 75,
    },
    {
        name: "Ghanim",
        scienceMarks: 40,
        englishMarks: 45,
        mathsMarks: 35,
        physicsMarks: 50,
        computerMarks: 60,
    },
];

function calculateMarks(student) {

    const total =
        student.scienceMarks +
        student.englishMarks +
        student.mathsMarks +
        student.physicsMarks +
        student.computerMarks;

    const percentage = (total / totalMarks) * 100;

    return { percentage, total };
}

for (let index = 0; index < students.length; index++) {

    const result = calculateMarks(students[index]);

    console.log(" ");
    console.log("STUDENT MARKSHEET");
    console.log(" ");

    console.log("Name: " + students[index].name);
    console.log("Science: " + students[index].scienceMarks);
    console.log("English: " + students[index].englishMarks);
    console.log("Mathematics: " + students[index].mathsMarks);
    console.log("Physics: " + students[index].physicsMarks);
    console.log("Computer Science: " + students[index].computerMarks);

    console.log(" ");
    console.log(" ");
    console.log("Total Marks: " + result.total + "/500");
    console.log("Percentage: " + result.percentage + "%");

    result.percentage >= 40
        ? console.log("Result: PASSED")
        : console.log("Result: FAILED");

    console.log(" ");
}
