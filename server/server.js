const express = require("express");
const cors = require("cors");
const db = require("./db.js");
const multer = require("multer");
const path = require("path");
const fs = require("fs")

const app = express();
app.use(
    cors({
        origin: "*",
        allowedHeaders: "*",
        methods: "*",
    }),
);
app.use(express.static("static"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "static");
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + Date.now() + path.extname(file.originalname));
    },
});
let uploads = multer({ storage });

app.post(
    "/upload",
    uploads.fields([{ name: "image" }, { name: "audio" }]),
    async (req, res) => {
        try {
            await db.query(
                "INSERT INTO tracks(name, photo_url, audio_url, genre, color) VALUES(?, ?, ?, ?, ?)",
                [
                    req.body.name,
                    req.files.image[0].filename,
                    req.files.audio[0].filename,
                    req.body.genre,
                    req.body.color
                ],
            );
            res.status(201).redirect("http://localhost:5173/");
        } catch (error) {
            res.status(500).send(error.message);
        }
    },
);

app.get("/audios", async (req, res) => {
    try {
        let [results] = await db.query(`SELECT * FROM tracks`);
        res.status(200).json(results);
    } catch (error) {
        console.log(error);
        res.status(500).send(error.message);
    }
});

app.post("/search", async (req, res) => {
    try {
        let data =  req.body.data
        let search = `%${data}%`;

        let [results] = await db.query(
            `SELECT * FROM tracks WHERE name LIKE ? OR genre LIKE ?`,
            [search, search]
        );
        res.status(200).json(results);
    } catch (error) {
        console.log(error);
        res.status(500).send(error.message);
    }
});

function getAudio(req, res) {
    const audioPath = path.resolve(__dirname, "static", req.filename);

    const stat = fs.statSync(audioPath);
    const fileSize = stat.size;

    const range = req.headers.range;
    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        if (start >= fileSize) {
            res.status(416).send("запит за межами діапазону");
            return;
        }
        const chunkSize = end - start + 1;
        const file = fs.createReadStream(audioPath, { start, end });
        const head = {
            "Content-Range": `bytes ${start}-${end}/${fileSize}`,
            "Content-Length": chunkSize,
            "Accept-Ranges": "bytes",
            "Content-Type": "audio/mp3",
        };
        res.writeHead(206, head);
        file.pipe(res);
    } else {
        const head = {
            "Content-Type": "audio/mp3",
            "Content-Length": fileSize,
        };
        res.writeHead(200, head);
        fs.createReadStream(audioPath).pipe(res);
    }
}

app.get(
    "/audio/:id",
    async (req, res, next) => {
        try {
            const id = req.params.id;
            let [result] = await db.query("SELECT * FROM tracks WHERE id = ?", [id]);
            if (result.length === 0) {
                res.status(404);
                res.send("Audio not found");
            } else {
                req.filename = result[0].audio_url;
                next();
            }
        } catch (error) {
            res.status(500).end(error.message);
            return console.log(error)
            
        }
    },
    getAudio,
);

app.listen(3000, () => console.log("Server started on port 3000"));
