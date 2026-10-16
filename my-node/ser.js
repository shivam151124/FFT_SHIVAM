const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = 3000;

const students = [
    {
        id: "ST101",
        name: "Aarav Sharma",
        course: "MCA",
        semester: "2",
        python: 88,
        dbms: 76,
        web: 91,
        maths: 82,
        ads: 79
    },
    {
        id: "ST102",
        name: "Ananya Patil",
        course: "MCA",
        semester: "2",
        python: 94,
        dbms: 89,
        web: 96,
        maths: 91,
        ads: 93
    },
    {
        id: "ST103",
        name: "Rahul Verma",
        course: "MCA",
        semester: "2",
        python: 62,
        dbms: 58,
        web: 71,
        maths: 65,
        ads: 60
    },
    {
        id: "ST104",
        name: "Sneha Kulkarni",
        course: "MCA",
        semester: "2",
        python: 81,
        dbms: 85,
        web: 78,
        maths: 88,
        ads: 84
    },
    {
        id: "ST105",
        name: "Vivek Joshi",
        course: "MCA",
        semester: "2",
        python: 45,
        dbms: 54,
        web: 49,
        maths: 52,
        ads: 47
    },
    {
        id: "ST106",
        name: "Priya Nair",
        course: "MCA",
        semester: "2",
        python: 73,
        dbms: 77,
        web: 69,
        maths: 75,
        ads: 72
    }
];


// Calculate Result
function calculate(student) {

    const marks = [
        student.python,
        student.dbms,
        student.web,
        student.maths,
        student.ads
    ];

    const total = marks.reduce((sum, mark) => sum + mark, 0);

    const average = total / marks.length;

    const percentage = average;

    let grade = "F";

    if (percentage >= 90)
        grade = "A+";
    else if (percentage >= 80)
        grade = "A";
    else if (percentage >= 70)
        grade = "B";
    else if (percentage >= 60)
        grade = "C";
    else if (percentage >= 50)
        grade = "D";

    const passed = marks.every(mark => mark >= 40);

    return {
        ...student,
        total,
        average,
        percentage,
        grade: passed ? grade : "F",
        status: passed ? "PASS" : "FAIL"
    };
}


// Dashboard
function dashboard(url) {

    const q =
        (url.searchParams.get("q") || "")
            .trim()
            .toLowerCase();

    const status =
        url.searchParams.get("status") || "ALL";

    const grade =
        url.searchParams.get("grade") || "ALL";

    const data = students.map(calculate);


    // Filter
    const filtered = data.filter(student => {

        const matchesSearch =
            !q ||
            student.name.toLowerCase().includes(q) ||
            student.id.toLowerCase().includes(q);

        const matchesStatus =
            status === "ALL" ||
            student.status === status;

        const matchesGrade =
            grade === "ALL" ||
            student.grade === grade;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesGrade
        );
    });


    // Dashboard values
    const passed = data.filter(
        student => student.status === "PASS"
    ).length;

    const average =
        data.reduce(
            (sum, student) => sum + student.percentage,
            0
        ) / data.length;

    const topStudent =
        [...data].sort(
            (a, b) => b.percentage - a.percentage
        )[0];


    // Student rows
    let rows = "";

    filtered.forEach(student => {

        rows += `
        <tr>

            <td>${student.id}</td>

            <td>
                <a href="/student?id=${student.id}">
                    ${student.name}
                </a>
            </td>

            <td>${student.total}/500</td>

            <td>${student.percentage.toFixed(2)}%</td>

            <td class="grade">
                ${student.grade}
            </td>

            <td>
                <span class="${student.status === "PASS" ? "pass" : "fail"}">
                    ${student.status}
                </span>
            </td>

        </tr>
        `;
    });


    if (rows === "") {

        rows = `
        <tr>
            <td colspan="6" class="empty">
                No student found.
            </td>
        </tr>
        `;
    }


    let html = fs.readFileSync(
        path.join(__dirname, "index.html"),
        "utf8"
    );


    html = html
        .replace("{{TOTAL_STUDENTS}}", data.length)
        .replace("{{PASSED_STUDENTS}}", passed)
        .replace("{{AVERAGE}}", average.toFixed(2))
        .replace("{{TOP_STUDENT}}", topStudent.name)
        .replace("{{ROWS}}", rows)
        .replace(
            "{{SEARCH_VALUE}}",
            url.searchParams.get("q") || ""
        );


    return html;
}


// Student Details
function studentPage(url) {

    const id = url.searchParams.get("id");

    const student =
        students
            .map(calculate)
            .find(student => student.id === id);


    if (!student) {

        return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Student Not Found</title>
            <link rel="stylesheet" href="/style.css">
        </head>

        <body>

            <div class="container">

                <div class="panel">

                    <h2>Student Not Found</h2>

                    <a href="/" class="back">
                        ← Back to Dashboard
                    </a>

                </div>

            </div>

        </body>
        </html>
        `;
    }


    let html = fs.readFileSync(
        path.join(__dirname, "student.html"),
        "utf8"
    );


    html = html
        .replaceAll("{{NAME}}", student.name)
        .replaceAll("{{ID}}", student.id)
        .replaceAll("{{COURSE}}", student.course)
        .replaceAll("{{SEMESTER}}", student.semester)
        .replaceAll("{{PYTHON}}", student.python)
        .replaceAll("{{DBMS}}", student.dbms)
        .replaceAll("{{WEB}}", student.web)
        .replaceAll("{{MATHS}}", student.maths)
        .replaceAll("{{ADS}}", student.ads)
        .replace("{{TOTAL}}", student.total)
        .replace("{{AVERAGE}}", student.average.toFixed(2))
        .replace("{{PERCENTAGE}}", student.percentage.toFixed(2))
        .replace("{{GRADE}}", student.grade)
        .replace("{{STATUS}}", student.status);


    return html;
}


// Server
const server = http.createServer((req, res) => {

    const url = new URL(
        req.url,
        `http://${req.headers.host}`
    );


    // Dashboard
    if (url.pathname === "/") {

        const html = dashboard(url);

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(html);
    }


    // Student page
    else if (url.pathname === "/student") {

        const html = studentPage(url);

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(html);
    }


    // CSS
    else if (url.pathname === "/style.css") {

        const css = fs.readFileSync(
            path.join(__dirname, "style.css"),
            "utf8"
        );

        res.writeHead(200, {
            "Content-Type": "text/css"
        });

        res.end(css);
    }


    // 404
    else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("404 - Page Not Found");
    }

});


server.listen(PORT, () => {

    console.log(
        `Student Result Dashboard running at http://localhost:${PORT}`
    );

});