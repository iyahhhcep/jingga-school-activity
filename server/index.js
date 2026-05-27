import express from "express"
import cors from "cors"
import mysql from "mysql2"

const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "",
    database: "jingga_school",

})

db.connect((err) => {

    if (err) {

        console.log("Koneksi gagal")

    } else {

        console.log("Koneksi MySQL berhasil")

    }

})

app.get("/siswa", (req, res) => {

    db.query(
        "SELECT * FROM absensi",
        (err, result) => {

            if (err) {

                res.send(err)

            } else {

                res.send(result)

            }

        }
    )

})

app.listen(5000, () => {

    console.log(
        "Server berjalan di port 5000"
    )

})