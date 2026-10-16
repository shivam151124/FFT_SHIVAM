// const http = require('http');
// const { URL } = require('url');

// const PORT = 3000;

// const students = [
//   { id: 'ST101', name: 'Aarav Sharma', course: 'MCA', semester: '2', python: 88, dbms: 76, web: 91, maths: 82, ads: 79 },
//   { id: 'ST102', name: 'Ananya Patil', course: 'MCA', semester: '2', python: 94, dbms: 89, web: 96, maths: 91, ads: 93 },
//   { id: 'ST103', name: 'Rahul Verma', course: 'MCA', semester: '2', python: 62, dbms: 58, web: 71, maths: 65, ads: 60 },
//   { id: 'ST104', name: 'Sneha Kulkarni', course: 'MCA', semester: '2', python: 81, dbms: 85, web: 78, maths: 88, ads: 84 },
//   { id: 'ST105', name: 'Vivek Joshi', course: 'MCA', semester: '2', python: 45, dbms: 54, web: 49, maths: 52, ads: 47 },
//   { id: 'ST106', name: 'Priya Nair', course: 'MCA', semester: '2', python: 73, dbms: 77, web: 69, maths: 75, ads: 72 }
// ];

// function calculate(student) {
//   const marks = [student.python, student.dbms, student.web, student.maths, student.ads];
//   const total = marks.reduce((sum, mark) => sum + mark, 0);
//   const average = total / marks.length;
//   const percentage = average;
//   let grade = 'F';
//   if (percentage >= 90) grade = 'A+';
//   else if (percentage >= 80) grade = 'A';
//   else if (percentage >= 70) grade = 'B';
//   else if (percentage >= 60) grade = 'C';
//   else if (percentage >= 50) grade = 'D';
//   const passed = marks.every(mark => mark >= 40);
//   return { ...student, total, average, percentage, grade: passed ? grade : 'F', status: passed ? 'PASS' : 'FAIL' };
// }

// function escapeHtml(value) {
//   return String(value)
//     .replaceAll('&', '&amp;')
//     .replaceAll('<', '&lt;')
//     .replaceAll('>', '&gt;')
//     .replaceAll('"', '&quot;')
//     .replaceAll("'", '&#039;');
// }

// function page(title, body) {
//   return `<!DOCTYPE html>
// <html lang="en">
// <head>
// <meta charset="UTF-8">
// <meta name="viewport" content="width=device-width, initial-scale=1.0">
// <title>${escapeHtml(title)}</title>
// <style>
// *{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#f4f6f8;color:#17202a}.wrap{max-width:1150px;margin:auto;padding:24px}.header{background:#17202a;color:#fff;padding:24px;border-radius:14px;margin-bottom:20px}.header h1{margin:0 0 6px}.header p{margin:0;color:#d8dee4}.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px}.card{background:#fff;padding:18px;border-radius:12px;box-shadow:0 2px 8px #00000012}.card small{color:#6b7280}.card strong{display:block;font-size:26px;margin-top:7px}.panel{background:#fff;border-radius:12px;padding:20px;box-shadow:0 2px 8px #00000012;margin-bottom:20px}.filters{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:10px}input,select,button{padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px}button{background:#17202a;color:#fff;cursor:pointer}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse}th,td{padding:12px;border-bottom:1px solid #e5e7eb;text-align:left;white-space:nowrap}th{background:#f8fafc}.badge{padding:5px 9px;border-radius:20px;font-size:12px;font-weight:bold}.pass{background:#dcfce7;color:#166534}.fail{background:#fee2e2;color:#991b1b}.grade{font-weight:bold}.student{display:grid;grid-template-columns:1fr 1fr;gap:14px}.info{background:#f8fafc;padding:14px;border-radius:9px}.marks{margin-top:14px}.back{display:inline-block;margin-bottom:15px;text-decoration:none;color:#17202a;font-weight:bold}.summary{margin-top:15px;padding:16px;background:#f8fafc;border-radius:10px}.empty{text-align:center;padding:30px;color:#6b7280}.footer{text-align:center;color:#6b7280;font-size:13px;padding:12px}@media(max-width:800px){.cards{grid-template-columns:repeat(2,1fr)}.filters{grid-template-columns:1fr}.student{grid-template-columns:1fr}}@media(max-width:500px){.cards{grid-template-columns:1fr}}
// </style>
// </head>
// <body><div class="wrap">${body}<div class="footer">Interactive Student Result Dashboard • Built with Node.js only</div></div></body>
// </html>`;
// }

// function dashboard(url) {
//   const q = (url.searchParams.get('q') || '').trim().toLowerCase();
//   const status = url.searchParams.get('status') || 'ALL';
//   const grade = url.searchParams.get('grade') || 'ALL';
//   const data = students.map(calculate);
//   const filtered = data.filter(s => {
//     const matchesQ = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
//     const matchesStatus = status === 'ALL' || s.status === status;
//     const matchesGrade = grade === 'ALL' || s.grade === grade;
//     return matchesQ && matchesStatus && matchesGrade;
//   });
//   const passed = data.filter(s => s.status === 'PASS').length;
//   const avg = data.reduce((a,s) => a + s.percentage, 0) / data.length;
//   const top = [...data].sort((a,b) => b.percentage - a.percentage)[0];

//   const rows = filtered.map(s => `<tr>
// <td>${escapeHtml(s.id)}</td><td><a href="/student?id=${encodeURIComponent(s.id)}">${escapeHtml(s.name)}</a></td>
// <td>${s.total}/500</td><td>${s.percentage.toFixed(2)}%</td><td class="grade">${s.grade}</td>
// <td><span class="badge ${s.status === 'PASS' ? 'pass' : 'fail'}">${s.status}</span></td>
// </tr>`).join('');

//   return page('Student Result Dashboard', `<div class="header"><h1>Interactive Student Result Dashboard</h1><p>Search, filter and view academic performance.</p></div>
// <div class="cards"><div class="card"><small>Total Students</small><strong>${data.length}</strong></div><div class="card"><small>Passed</small><strong>${passed}</strong></div><div class="card"><small>Overall Average</small><strong>${avg.toFixed(2)}%</strong></div><div class="card"><small>Top Student</small><strong>${escapeHtml(top.name.split(' ')[0])}</strong></div></div>
// <div class="panel"><h2>Search & Filter</h2><form method="GET" action="/" class="filters"><input name="q" value="${escapeHtml(url.searchParams.get('q') || '')}" placeholder="Search by name or student ID"><select name="status"><option value="ALL" ${status==='ALL'?'selected':''}>All Results</option><option value="PASS" ${status==='PASS'?'selected':''}>Pass</option><option value="FAIL" ${status==='FAIL'?'selected':''}>Fail</option></select><select name="grade"><option value="ALL">All Grades</option>${['A+','A','B','C','D','F'].map(g=>`<option value="${g}" ${grade===g?'selected':''}>Grade ${g}</option>`).join('')}</select><button type="submit">Apply Filter</button></form></div>
// <div class="panel"><h2>Student Results</h2><div class="table-wrap"><table><thead><tr><th>ID</th><th>Student</th><th>Total</th><th>Percentage</th><th>Grade</th><th>Result</th></tr></thead><tbody>${rows || '<tr><td colspan="6" class="empty">No student found.</td></tr>'}</tbody></table></div></div>`);
// }

// function studentPage(url) {
//   const id = url.searchParams.get('id');
//   const student = students.map(calculate).find(s => s.id === id);
//   if (!student) return page('Student Not Found', '<div class="panel"><h2>Student not found</h2><a class="back" href="/">← Back to Dashboard</a></div>');
//   const subjects = [['Python',student.python],['DBMS',student.dbms],['Web Technology',student.web],['Mathematics',student.maths],['ADS',student.ads]];
//   return page(student.name, `<div class="header"><h1>Student Result</h1><p>${escapeHtml(student.name)} • ${escapeHtml(student.id)}</p></div><a class="back" href="/">← Back to Dashboard</a>
// <div class="panel"><div class="student"><div class="info"><b>Student Name</b><br>${escapeHtml(student.name)}</div><div class="info"><b>Student ID</b><br>${escapeHtml(student.id)}</div><div class="info"><b>Course</b><br>${escapeHtml(student.course)}</div><div class="info"><b>Semester</b><br>${escapeHtml(student.semester)}</div></div>
// <div class="marks"><h2>Subject-wise Marks</h2><table><thead><tr><th>Subject</th><th>Marks</th><th>Status</th></tr></thead><tbody>${subjects.map(([name,mark])=>`<tr><td>${name}</td><td>${mark}/100</td><td><span class="badge ${mark>=40?'pass':'fail'}">${mark>=40?'PASS':'FAIL'}</span></td></tr>`).join('')}</tbody></table></div>
// <div class="summary"><b>Total:</b> ${student.total}/500 &nbsp; | &nbsp; <b>Average:</b> ${student.average.toFixed(2)} &nbsp; | &nbsp; <b>Percentage:</b> ${student.percentage.toFixed(2)}% &nbsp; | &nbsp; <b>Grade:</b> ${student.grade} &nbsp; | &nbsp; <b>Result:</b> ${student.status}</div></div>`);
// }

// const server = http.createServer((req, res) => {
//   const url = new URL(req.url, `http://${req.headers.host}`);
//   let html;
//   if (url.pathname === '/student') html = studentPage(url);
//   else if (url.pathname === '/') html = dashboard(url);
//   else { res.writeHead(404, {'Content-Type':'text/plain'}); return res.end('404 - Page Not Found'); }
//   res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
//   res.end(html);
// });

// server.listen(PORT, () => console.log(`Student Result Dashboard running at http://localhost:${PORT}`));
const http = require("http");

const students = [
    {
        id: 1,
        name: "Rahul",
        python: 80,
        maths: 75,
        dbms: 85,
        javascript: 90
    },
    {
        id: 2,
        name: "Priya",
        python: 90,
        maths: 88,
        dbms: 92,
        javascript: 95
    },
    {
        id: 3,
        name: "Amit",
        python: 45,
        maths: 50,
        dbms: 55,
        javascript: 48
    }
];

function getGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 50) {
        return "D";
    } else {
        return "F";
    }
}

function getResult(student) {
    if (
        student.python >= 40 &&
        student.maths >= 40 &&
        student.dbms >= 40 &&
        student.javascript >= 40
    ) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

const server = http.createServer((req, res) => {

    let output = "";

    output += "<h1>Student Result Dashboard</h1>";

    for (let student of students) {

        let total =
            student.python +
            student.maths +
            student.dbms +
            student.javascript;

        let percentage = total / 4;

        let grade = getGrade(percentage);
        let result = getResult(student);

        output += "<hr>";

        output += "<h2>Student Details</h2>";
        output += "<p>ID: " + student.id + "</p>";
        output += "<p>Name: " + student.name + "</p>";

        output += "<h3>Subject Marks</h3>";
        output += "<p>Python: " + student.python + "</p>";
        output += "<p>Maths: " + student.maths + "</p>";
        output += "<p>DBMS: " + student.dbms + "</p>";
        output += "<p>JavaScript: " + student.javascript + "</p>";

        output += "<h3>Performance</h3>";
        output += "<p>Total: " + total + "</p>";
        output += "<p>Average: " + percentage + "</p>";
        output += "<p>Percentage: " + percentage + "%</p>";
        output += "<p>Grade: " + grade + "</p>";
        output += "<p>Result: " + result + "</p>";
    }

    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(output);
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});