const fs = require("fs");
const read = require("readline");
const path = require("path");

// task 1

// 1. Read the file using `fs.readFileSync` and log the content to the console


const data = fs.readFileSync(path.join(__dirname, "info.txt"), { encoding: "utf8", flag: "r" });
console.log(data);


// 2. Read the same file using `fs.readFile` (asynchronous).
fs.readFile(path.join(__dirname, "info.txt"), { encoding: "utf-8", flag: "r" }, (err, data) => {
    if (err) {
        console.error("File Not Found:", err);
    } else {
        console.log(data);
    }
});

// 3. Create a new file `summary.txt` with a sentence like:
fs.readFile(path.join(__dirname, "info.txt"), { encoding: "utf-8", flag: "r" }, (err, data) => {
    if (err) {
        console.error("File Not Found:", err);
    } else {
        const sumLength = `This file was read successfully and contains ${data.length} characters.`;
        fs.writeFile(path.join(__dirname, "summery.txt"), sumLength, (err) => {
            if (err) {
                console.error("error");
            } else {
                console.log("summary File Created......");
            }
        });
    }
});


// task 2

const http = require("http");
const { promises } = require("dns");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("Welcome");

    } else if (req.url === "/about") {
        res.writeHead(200, { "content-type": "text/html" })
        res.end("My name is omar ahmed said shaltoot, A soon 4th year student at FUE and am taking the node.js course.");
    } else if (req.url === "/data") {
        fs.readFile(path.join(__dirname, "data.json"), "utf-8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Error reading data file");
            } else {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page not found");
    }
});



server.listen(3000, () => {
    console.log("Server is running on port 3000");
})



// 3. Callback Hell to Promises

fs.readFile("step1.txt", "utf-8", (err, data) => {
    if (err) {
        console.error("Error reading step1.txt:", err);
    } else {
        console.log("Step 1:", data);
    }

    fs.readFile("step2.txt", "utf-8", (err, data) => {
        if (err) {
            console.error("Error reading step2.txt:", err);
        } else {
            console.log("Step 2:", data);
        }

        fs.readFile("step3.txt", "utf-8", (err, data) => {
            if (err) {
                console.error("Error reading step3.txt:", err);
            } else {
                console.log("Step 3:", data);
            }
        });
    });
});

// 2. Refactor the same logic using promise chaining.
const readFiles = (filePath) => {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, "utf-8", (err, data) => {
            if (err) {
                reject(err);
            } else {
                resolve(data);
            }
        });
    });
}
readFiles("step1.txt").then((data) => {
    console.log("Step 1:", data);
    return readFiles("step2.txt");
}).then((data) => {
    console.log("Step 2:", data);
    return readFiles("step3.txt");
}).then((data) => {
    console.log("Step 3:", data);
}).catch((err) => {
    console.error("Error:", err);
});


// 3. Do the same using async/await.
async function ReadFiles2() {
    try {
        const file1 = await fs.promises.readFile("step1.txt", "utf-8");
        console.log(file1);
        const file2 = await fs.promises.readFile("step2.txt", "utf-8");
        console.log(file2);
        const file3 = await fs.promises.readFile("step3.txt", "utf-8");
        console.log(file3);
    } catch (err) {
        console.error("Error:", err);
    }
};

ReadFiles2();


// 4. Custom Module
/* Create a file `math.js` that exports 4 functions: `add`, `sub`, `mult`, and `div`.
Then in another file `app.js`, import and use these functions to log results. */
const math = require("./math");
console.log("Addition:", math.add(5, 3));
console.log("Subtraction:", math.sub(5, 3));
console.log("Multiplication:", math.mult(5, 3));
console.log("Division:", math.div(5, 3));