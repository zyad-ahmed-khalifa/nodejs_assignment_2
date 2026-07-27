const path = require("node:path");
const fs = require("node:fs");
const http = require("node:http");
const { json } = require("node:stream/consumers");
const port = 3000;

const server = http.createServer((req, res) => {
    const { url, method } = req;
    if (url.includes("/user") && method === "GET") {
        const id = url.split("/").at(2);
        let users;
        fs.readFile(path.resolve("./users.json"), 'utf-8', (error, data) => {
            if (error) {
                console.log(error);
                res.writeHead(500, { "content-type": "application/json" });
                res.write(JSON.stringify({
                    message: "500, internal server error"
                }))
                return res.end()
            }
            users = JSON.parse(data)
            let body = "";
            req.on("data", (chunk) => {
                body += chunk
            })
            req.on("end", () => {
                const match = users.find((ele) => {
                    return ele.id == id;
                })
                if (match) {
                    res.writeHead(404, { "content-type": "application/json" });
                    res.write(JSON.stringify({
                        message: "user found",
                        user: match
                    }));
                    return res.end(""); 
                } else {
                    res.writeHead(404, { "content-type": "application/json" });
                    res.write(JSON.stringify({
                        message: "user not found"
                    }));
                    return res.end("");
                }
            })
        })
    } else {
        res.writeHead(404, { "content-type": "application/json" });
        res.write(JSON.stringify({
            message: "404, not found"
        }))
        res.end();
    }
})

server.listen(port, () => {
    console.log(`server is running on port ${port}`);
})
server.on("error", (error) => {
    console.log(error.message);
})