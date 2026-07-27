const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const port = 3000;

const server = http.createServer((req, res) => {
    const { url, method } = req;
    if (url == "/user" && method == "POST") {
        let users;
        fs.readFile(path.resolve("./users.json"), "utf-8", (error, data) => {
            if (error) {
                console.log(error);
                res.writeHead(500, { "content-type": "application/json" });
                res.write(JSON.stringify({
                    message: "500, internal server error"
                }))
                return res.end()
            }
            users = JSON.parse(data);
            let body = "";
            req.on("data", (chunk) => {
                body += chunk
            })
            req.on("end", () => {
                const { name, age, email } = JSON.parse(body)
                const match = users.find((ele) => {
                    return ele.email === email;
                })
                if (match) {
                    res.writeHead(409, { "content-type": "application/json" });
                    res.write(JSON.stringify({ message: "email already exists" }));
                    return res.end();
                }
                users.push(JSON.parse(body))
                fs.writeFile(path.resolve("./users.json"), JSON.stringify(users), (error) => {
                    if (error) {
                        console.log(error.message);
                        res.writeHead(500, { "content-type": "application/json" });
                        res.write(JSON.stringify({
                            message: "500, internal server error"
                        }))
                        return res.end()
                    }
                    res.writeHead(200, { "content-type": "application/json" });
                    res.write(JSON.stringify({ message: "user added successfully" }));
                    return res.end();
                })
            })
        })
    } else {
        res.writeHead(404, { "content-type": "application/json" });
        res.write(JSON.stringify({ message: "404, not found" }));
        res.end();
    }
})
server.listen(port, () => {
    console.log(`server is running on port ${port}`);
})

server.on("error", (error) => {
    console.log(error.message);
})