import { useEffect, useMemo, useState } from "react"
import axios from "axios"

import {
    FaTrash,
    FaSearch,
    FaClipboardCheck,
    FaUsers,
    FaBook,
    FaPlus,
    FaEdit,
} from "react-icons/fa"

function Absensi() {

    // =========================
    // STATE
    // =========================

    const [nama, setNama] = useState("")
    const [kelas, setKelas] = useState("")
    const [ekskul, setEkskul] = useState("Voli")
    const [cari, setCari] = useState("")

    const [data, setData] = useState([])

    const [editId, setEditId] = useState(null)

    // =========================
    // DAFTAR EKSKUL
    // =========================

    const daftarEkskul = [

        "Voli",
        "Futsal",
        "Basket",
        "Pramuka",
        "Paskibra",
        "Kasaga",
        "Bahasa Jepang",
        "Silat",
        "PMR",

    ]

    // =========================
    // AMBIL DATA
    // =========================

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
    // TOTAL
    // =========================

    const totalSiswa = data.length

    const totalHadir = data.reduce(
        (total, item) => {

            return total + item.hadir

        },
        0
    )

    // =========================
    // FILTER
    // =========================

    const dataFilter = useMemo(() => {

        return data.filter((item) => {

            return (

                item.nama
                    .toLowerCase()
                    .includes(cari.toLowerCase())

                ||

                item.kelas
                    .toLowerCase()
                    .includes(cari.toLowerCase())

                ||

                item.ekskul
                    .toLowerCase()
                    .includes(cari.toLowerCase())

            )

        })

    }, [data, cari])

    // =========================
    // TAMBAH DATA
    // =========================

    const tambahData = async () => {

        if (!nama || !kelas) {

            alert("LENGKAPI DATA")

            return

        }

        try {

            await axios.post(
                "http://localhost:5000/tambah",
                {
                    nama: nama.toUpperCase(),
                    kelas: kelas.toUpperCase(),
                    ekskul,
                    hadir: 1,
                }
            )

            alert("DATA BERHASIL DITAMBAHKAN")

            setNama("")
            setKelas("")
            setEkskul("Voli")

            ambilData()

        } catch (error) {

            console.log(error)

        }

    }

    // =========================
    // HAPUS DATA
    // =========================

    const hapusData = async (id) => {

        const konfirmasi = confirm(
            "YAKIN INGIN MENGHAPUS DATA?"
        )

        if (!konfirmasi) return

        try {

            await axios.delete(
                `http://localhost:5000/hapus/${id}`
            )

            alert("DATA BERHASIL DIHAPUS")

            ambilData()

        } catch (error) {

            console.log(error)

        }

    }

    // =========================
    // EDIT DATA
    // =========================

    const editData = (item) => {

        setEditId(item.id)

        setNama(item.nama)

        setKelas(item.kelas)

        setEkskul(item.ekskul)

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })

    }

    // =========================
    // UPDATE DATA
    // =========================

    const updateData = async () => {

        try {

            await axios.put(
                `http://localhost:5000/update/${editId}`,
                {
                    nama,
                    kelas,
                    ekskul,
                }
            )

            alert("DATA BERHASIL DIUPDATE")

            setEditId(null)

            setNama("")
            setKelas("")
            setEkskul("Voli")

            ambilData()

        } catch (error) {

            console.log(error)

        }

    }

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            {/* HEADER */}

            <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white p-8 rounded-[35px] shadow-2xl mb-8">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                    <div className="flex items-center gap-5">

                        <div className="bg-white/20 p-5 rounded-3xl">

                            <FaClipboardCheck className="text-5xl" />

                        </div>

                        <div>

                            <h1 className="text-5xl font-black">
                                DATA ABSENSI
                            </h1>

                            <p className="text-blue-100 mt-2">
                                Sistem Absensi Ekstrakurikuler
                            </p>

                        </div>

                    </div>

                    <div className="text-right">

                        <p className="text-blue-100">
                            Total Data
                        </p>

                        <h1 className="text-5xl font-black">
                            {data.length}
                        </h1>

                    </div>

                </div>

            </div>

            {/* CARD */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                <div className="bg-white p-6 rounded-[30px] shadow-xl">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-gray-500">
                                Total Ekskul
                            </p>

                            <h1 className="text-5xl font-black text-blue-600 mt-2">
                                {daftarEkskul.length}
                            </h1>

                        </div>

                        <FaBook className="text-5xl text-blue-500" />

                    </div>

                </div>

                <div className="bg-white p-6 rounded-[30px] shadow-xl">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-gray-500">
                                Total Siswa
                            </p>

                            <h1 className="text-5xl font-black text-green-600 mt-2">
                                {totalSiswa}
                            </h1>

                        </div>

                        <FaUsers className="text-5xl text-green-500" />

                    </div>

                </div>

                <div className="bg-white p-6 rounded-[30px] shadow-xl">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-gray-500">
                                Total Kehadiran
                            </p>

                            <h1 className="text-5xl font-black text-purple-600 mt-2">
                                {totalHadir}x
                            </h1>

                        </div>

                        <FaClipboardCheck className="text-5xl text-purple-500" />

                    </div>

                </div>

            </div>

            {/* FORM */}

            <div className="bg-white p-8 rounded-[35px] shadow-xl mb-8">

                <div className="flex items-center gap-4 mb-6">

                    <div className="bg-blue-100 p-4 rounded-2xl">

                        <FaPlus className="text-blue-600 text-2xl" />

                    </div>

                    <div>

                        <h1 className="text-3xl font-black text-blue-700">

                            {editId
                                ? "EDIT ABSENSI"
                                : "INPUT ABSENSI"}

                        </h1>

                        <p className="text-gray-500 mt-1">
                            Tambahkan data siswa ekstrakurikuler
                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

                    <select
                        value={ekskul}
                        onChange={(e) =>
                            setEkskul(e.target.value)
                        }
                        className="border-2 border-gray-200 p-4 rounded-2xl outline-none focus:border-blue-500"
                    >

                        {daftarEkskul.map((item, index) => (

                            <option key={index}>
                                {item}
                            </option>

                        ))}

                    </select>

                    <input
                        type="text"
                        placeholder="Nama Siswa"
                        value={nama}
                        onChange={(e) =>
                            setNama(e.target.value)
                        }
                        className="border-2 border-gray-200 p-4 rounded-2xl outline-none focus:border-blue-500"
                    />

                    <input
                        type="text"
                        placeholder="Kelas"
                        value={kelas}
                        onChange={(e) =>
                            setKelas(e.target.value)
                        }
                        className="border-2 border-gray-200 p-4 rounded-2xl outline-none focus:border-blue-500"
                    />

                    {editId ? (

                        <button
                            onClick={updateData}
                            className="bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-black text-lg"
                        >
                            UPDATE
                        </button>

                    ) : (

                        <button
                            onClick={tambahData}
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg"
                        >
                            INPUT
                        </button>

                    )}

                </div>

            </div>

            {/* SEARCH */}

            <div className="bg-white p-6 rounded-[35px] shadow-xl mb-8">

                <div className="flex items-center gap-4 border-2 border-gray-200 rounded-2xl p-4">

                    <FaSearch className="text-gray-400 text-xl" />

                    <input
                        type="text"
                        placeholder="Cari nama / kelas / ekskul..."
                        value={cari}
                        onChange={(e) =>
                            setCari(e.target.value)
                        }
                        className="w-full outline-none text-lg"
                    />

                </div>

            </div>

            {/* TABLE */}

            <div className="bg-white p-8 rounded-[35px] shadow-xl overflow-x-auto">

                <div className="flex justify-between items-center mb-6">

                    <div>

                        <h1 className="text-3xl font-black text-blue-700">
                            Data Siswa
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Seluruh data absensi ekstrakurikuler
                        </p>

                    </div>

                    <div className="bg-blue-100 text-blue-700 px-5 py-3 rounded-2xl font-bold">
                        {dataFilter.length} Data
                    </div>

                </div>

                <table className="w-full">

                    <thead>

                        <tr className="bg-blue-600 text-white">

                            <th className="p-5 rounded-l-2xl">
                                No
                            </th>

                            <th className="p-5">
                                Nama
                            </th>

                            <th className="p-5">
                                Kelas
                            </th>

                            <th className="p-5">
                                Ekskul
                            </th>

                            <th className="p-5">
                                Hadir
                            </th>

                            <th className="p-5 rounded-r-2xl">
                                Aksi
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {dataFilter.map((item, index) => (

                            <tr
                                key={item.id}
                                className="border-b text-center hover:bg-blue-50 duration-200"
                            >

                                <td className="p-5 font-bold">
                                    {index + 1}
                                </td>

                                <td className="p-5 font-bold">
                                    {item.nama}
                                </td>

                                <td className="p-5">
                                    {item.kelas}
                                </td>

                                <td className="p-5">

                                    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">
                                        {item.ekskul}
                                    </span>

                                </td>

                                <td className="p-5">

                                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-black">
                                        {item.hadir}x
                                    </span>

                                </td>

                                <td className="p-5">

                                    <div className="flex items-center justify-center gap-3">

                                        <button
                                            onClick={() =>
                                                editData(item)
                                            }
                                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-2xl"
                                        >

                                            <FaEdit />

                                        </button>

                                        <button
                                            onClick={() =>
                                                hapusData(item.id)
                                            }
                                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-2xl"
                                        >

                                            <FaTrash />

                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    )

}

export default Absensi