import { useEffect, useState } from "react"
import axios from "axios"

import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

import {
    FaFilePdf,
    FaPrint,
} from "react-icons/fa"

function Laporan() {

    const [data, setData] = useState([])

    useEffect(() => {

        ambilData()

    }, [])

    const ambilData = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/siswa"
            )

            setData(response.data)

        } catch (error) {

            console.log(error)

        }

    }

    // =========================
    // EXPORT PDF
    // =========================

    const exportPDF = () => {

        const doc = new jsPDF()

        doc.setFontSize(20)

        doc.text(
            "LAPORAN ABSENSI EKSKUL",
            14,
            20
        )

        doc.setFontSize(12)

        doc.text(
            "JINGGA School Activity",
            14,
            30
        )

        const tableColumn = [
            "No",
            "Nama",
            "Kelas",
            "Ekskul",
            "Hadir",
        ]

        const tableRows = []

        data.forEach((item, index) => {

            const siswaData = [

                index + 1,
                item.nama,
                item.kelas,
                item.ekskul,
                item.hadir + "x",

            ]

            tableRows.push(siswaData)

        })

        autoTable(doc, {

            head: [tableColumn],

            body: tableRows,

            startY: 40,

        })

        doc.save("laporan-ekskul.pdf")

    }

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            {/* HEADER */}

            <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 rounded-[35px] shadow-2xl mb-8">

                <div className="flex items-center gap-5">

                    <div className="bg-white/20 p-5 rounded-3xl">

                        <FaFilePdf className="text-5xl" />

                    </div>

                    <div>

                        <h1 className="text-5xl font-black">
                            LAPORAN PDF
                        </h1>

                        <p className="text-red-100 mt-2">
                            Export Laporan Absensi Ekskul
                        </p>

                    </div>

                </div>

            </div>

            {/* BUTTON */}

            <div className="bg-white p-8 rounded-[35px] shadow-xl">

                <button
                    onClick={exportPDF}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-5 rounded-3xl text-xl font-black flex items-center gap-4"
                >

                    <FaPrint />

                    CETAK PDF

                </button>

            </div>

        </div>

    )

}

export default Laporan