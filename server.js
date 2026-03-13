const http = require('http');

const students = [
    { name: "John", course: "Web Development", age: 22 },
    { name: "Mary", course: "Cybersecurity", age: 24 },
    { name: "David", course: "Data Analysis", age: 21 }
];

const server = http.createServer((req, res) => {

    // HOME ROUTE
    if (req.url === "/") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Welcome to the Student Information Server</h1>
            <p>Available routes:</p>
            <ul>
                <li>/students</li>
                <li>/api/students</li>
                <li>/students/count</li>
            </ul>
        `);
    }

    // JSON API ROUTE
    else if (req.url === "/api/students") {

        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(JSON.stringify(students));
    }

    // HTML STUDENT LIST
    else if (req.url === "/students") {

        res.writeHead(200, { "Content-Type": "text/html" });

        let studentHTML = "";

        students.forEach(student => {
            studentHTML += `
                <li>
                    Name: ${student.name} <br>
                    Course: ${student.course} <br>
                    Age: ${student.age}
                </li><br>
            `;
        });

        res.end(`
            <h1>Student List</h1>
            <ul>
                ${studentHTML}
            </ul>
        `);
    }

    // STUDENT COUNT ROUTE
    else if (req.url === "/students/count") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Total Students</h1>
            <p>${students.length}</p>
        `);
    }

    // 404 ROUTE
    else {

        res.writeHead(404, { "Content-Type": "text/html" });

        res.end(`
            <h1>404 - Page Not Found</h1>
        `);
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});