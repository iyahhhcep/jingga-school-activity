const express = require("express")
const mysql = require("mysql2")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// KONEK MYSQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "jingga_school"
})

// TEST
db.connect((err) => {

    if (err) {
        console.log("MYSQL GAGAL")
    } else {
        console.log("MYSQL TERHUBUNG")
    }

})

// ===========================
// LOGIN
// ===========================

app.post("/login", (req, res) => {

    const { username, password } = req.body

    const sql =
        "SELECT * FROM users WHERE username=? AND password=?"

    db.query(
        sql,
        [username, password],
        (err, result) => {

            if (err) {
                return res.json(err)
            }

            if (result.length > 0) {

                res.json({
                    success: true,
                    user: result[0]
                })

            } else {

                res.json({
                    success: false
                })

            }

        }
    )

})

// ===========================
// GET ABSENSI
// ===========================

app.get("/absensi", (req, res) => {

    const sql =
        "SELECT * FROM absensi ORDER BY id DESC"

    db.query(sql, (err, result) => {

        if (err) {
            return res.json(err)
        }

        res.json(result)

    })

})

// ===========================
// TAMBAH ABSENSI
// ===========================

app.post("/absensi", (req, res) => {

    const {
        nama,
        kelas,
        ekskul,
        hadir,
        bulan,
        tanggal
    } = req.body

    const sql = `
        INSERT INTO absensi
        (nama, kelas, ekskul, hadir, bulan, tanggal)
        VALUES (?, ?, ?, ?, ?, ?)
    `

    db.query(
        sql,
        [
            nama,
            kelas,
            ekskul,
            hadir,
            bulan,
            tanggal
        ],
        (err, result) => {

            if (err) {
                return res.json(err)
            }

            res.json({
                success: true
            })

        }
    )

})

// ===========================
// HAPUS
// ===========================

app.delete("/absensi/:id", (req, res) => {

    const sql =
        "DELETE FROM absensi WHERE id=?"

    db.query(
        sql,
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.json(err)
            }

            res.json({
                success: true
            })

        }
    )

})

app.listen(3001, () => {
    console.log("SERVER RUNNING")
})