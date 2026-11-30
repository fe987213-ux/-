
let students = [

    {
        id: "1001",
        name: "فاطمه ابراهيم",
        average: 75
    },

    {
        id: "1002",
        name:"منه احمد",
        average: 45
    },

    {
        id: "1003",
        name: "محمد ابراهيم",
        average: 82
    },

    {
        id: "1004",
        name: "ندي اسماعيل",
        average: 47
    }

];


const form = document.getElementById("studentForm");

const studentsTable =
    document.getElementById("studentsTable");

const failedStudentsTable =
    document.getElementById("failedStudentsTable");


function getGrade(average) {

    if (average >= 90) {
        return "A+";
    }

    else if (average >= 80) {
        return "A";
    }

    else if (average >= 70) {
        return "B+";
    }

    else if (average >= 60) {
        return "B";
    }

    else if (average >= 50) {
        return "C";
    }

    else {
        return "F";
    }
}


function displayStudents() {

    studentsTable.innerHTML = "";

    students.forEach(function(student) {

        const row = document.createElement("tr");

        const grade = getGrade(student.average);

        row.innerHTML = `
            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.average}</td>

            <td class="grade">${grade}</td>
        `;

        studentsTable.appendChild(row);

    });
}



function displayFailedStudents() {

    failedStudentsTable.innerHTML = "";

    students.forEach(function(student) {

        if (student.average >= 40 &&
            student.average <= 49) {


            let newAverage = student.average + 5;


            if (newAverage > 50) {
                newAverage = 50;
            }

            const row = document.createElement("tr");

            row.classList.add("failed-row");

            row.innerHTML = `

                <td>${student.id}</td>

                <td>${student.name}</td>

                <td>${student.average}</td>

                <td>+ 5</td>

                <td>${newAverage}</td>

                <td class="grade failed">
                    ${getGrade(newAverage)}
                </td>

            `;

            failedStudentsTable.appendChild(row);
        }

    });
}


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id =
        document.getElementById("studentId").value;

    const name =
        document.getElementById("studentName").value;

    const average =
        Number(document.getElementById("average").value);

    students.push({

        id: id,

        name: name,

        average: average

    });

    displayStudents();

    displayFailedStudents();


    form.reset();

});


displayStudents();

displayFailedStudents();