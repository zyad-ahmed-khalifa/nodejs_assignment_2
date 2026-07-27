const path = require('node:path');
const fs = require("node:fs")
const os = require("node:os");
const { createGzip } = require("node:zlib");
const gzip = createGzip()
const { EventEmitter } = require("node:events");
const event = new EventEmitter();

// q1:
function getLogs() {
    return {
        file: __filename,
        dir: path.resolve()
    }
}
console.log(getLogs());

// q2:
function getFilename(filePath) {
    return path.basename(filePath);
}
console.log(getFilename("/user/files/report.pdf"));

// q3:
function buildPath(obj) {
    return path.format(obj);
}
console.log(buildPath({
    dir: "\\folder",
    name: "app",
    ext: ".js"
}))

// q4:
function getExtname(filePath) {
    return path.extname(filePath);
}
console.log(getExtname("/docs/readme.md"));

// q5:
function getParsedPath(filePath) {
    return path.parse(filePath);
}
console.log(getParsedPath("/home/app/main.js"));

// q6:
function isAbsolute(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isAbsolute("/home/user/file.txt"));

// q7:
function joinPaths(...paths) {
    return path.join(...paths);
}
console.log(joinPaths("src", "components", "app.js"));

// q8:
function resolvedPath(filePath) {
    return path.resolve(filePath);
}
console.log(resolvedPath("./index.js"))

// q9:
function join2Paths(path1, path2) {
    return path.join(path1, path2);
}
console.log(join2Paths("/folder1", "folder2/file.txt"));

// q10:
async function deleteFile(filePath) {
    try {
        await fs.promises.unlink(path.resolve(filePath));
        console.log(`file "${path.basename(filePath)}" is deleted`);
    } catch (error) {
        console.log(error.message)
    }
}
// deleteFile("./data.json")

// q11:
function createFolder(folderPath) {
    try {
        fs.mkdirSync(path.resolve(folderPath), { recursive: true });
        console.log("success")
    } catch (error) {
        console.log(error.message);
    }
}
// createFolder("./js")

// q12:
event.on("start", () => {
    console.log("Welcome event triggered!");
})
event.emit("start");

// q13:
event.on("login", (userName) => {
    console.log(`user logged as: ${userName}`);
})
event.emit("login", "zyad");

// q14:
function readFile(filePath) {
    try {
        const data = fs.readFileSync(path.resolve(filePath), 'utf-8');
        console.log(`file content: ${data}`);
    } catch (error) {
        console.log(error.message)
    }
}
// readFile("./data.txt");

// q15:
async function writeToFile(filePath, content) {
    try {
        fs.promises.writeFile(path.resolve(filePath), content, { flag: "a" });
        console.log("done")
    } catch (error) {
        console.log(error.message);
    }
}
// writeToFile("./data.txt", "async save")

// q16:
function isExsit(filePath) {
    return fs.existsSync(path.resolve(filePath))
}
console.log(isExsit("./main.js"))

// q17:
function osInfo() {
    return {platform: os.platform(), arch: os.arch()}
}
console.log(osInfo())

// q18:
function readByStream(filePath) {
    const readstream = fs.createReadStream(path.resolve(filePath));
    readstream.on("data", (chunk) => {
        console.log(chunk);
    })
}
// readByStream("./data.txt");

// q19:
function copyPaste(source, dest) {
    const read = fs.createReadStream(source, {encoding:"utf-8"});
    const write = fs.createWriteStream(dest);
    read.on("data", (chunk) => {
        write.write(chunk, (error) => {
            console.log(error.message);
        })
    })
}
// copyPaste("./data.txt", "./data2.txt");

// q20:
function copyCompressPaste(source, dest) {
    const read = fs.createReadStream(source, {encoding:"utf-8"});
    const write = fs.createWriteStream(dest);
    read.pipe(gzip).pipe(write);
    read.on("error", (error) => {
        console.log(error.message)
    })
}
// copyCompressPaste("./data.txt", "./data2.gz");

