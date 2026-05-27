import { useEffect, useMemo, useState } from "react"
import axios from "axios"

import {
    FaUsers,
    FaBook,
    FaClipboardCheck,
    FaSignOutAlt,
    FaSchool,
    FaSearch,
} from "react-icons/fa"

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts"

function Ekskul() {

    // =========================
    // LOGIN
    // =========================

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [role, setRole] = useState("")

    const [isLogin, setIsLogin] = useState(() => {
        return localStorage.getItem("loginAdmin") === "true"
    })

    // =========================
    // USER
    // =========================

    const users = [

        {
            username: "admin",
            password: "12345",
            role: "ADMIN",
        },

        {
            username: "voli",
            password: "12345",
            role: "PEMBINA VOLI",
        },

        {
            username: "futsal",
            password: "12345",
            role: "PEMBINA FUTSAL",
        },

    ]

    // =========================
    // LOGIN
    // =========================

    const handleLogin = () => {

        const cekUser = users.find((item) => {

            return (
                item.username === username &&
                item.password === password
            )

        })

        if (cekUser) {

            localStorage.setItem(
                "loginAdmin",
                "true"
            )

            localStorage.setItem(
                "role",
                cekUser.role
            )

            setRole(cekUser.role)

            setIsLogin(true)

            alert("LOGIN BERHASIL")

        } else {

            alert("USERNAME ATAU PASSWORD SALAH")

        }

    }

    // =========================
    // LOGOUT
    // =========================

    const handleLogout = () => {

        const konfirmasi = confirm(
            "YAKIN INGIN LOGOUT?"
        )

        if (!konfirmasi) return

        localStorage.removeItem("loginAdmin")
        localStorage.removeItem("role")

        setIsLogin(false)

    }

    // =========================
    // EKSKUL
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
    // STATE
    // =========================

    const [nama, setNama] = useState("")
    const [kelas, setKelas] = useState("")
    const [ekskul, setEkskul] = useState("Voli")
    const [cari, setCari] = useState("")
    const [data, setData] = useState([])

    // =========================
    // GET DATA MYSQL
    // =========================

    useEffect(() => {

        ambilData()

        const roleUser =
            localStorage.getItem("role")

        if (roleUser) {

            setRole(roleUser)

        }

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
    // INPUT DATA
    // =========================

    const tambahAbsensi = async () => {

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

            ambilData()

        } catch (error) {

            console.log(error)

        }

    }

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
    // CHART
    // =========================

    const chartData = useMemo(() => {

        return daftarEkskul.map((item) => {

            const total = data.filter(
                (siswa) =>
                    siswa.ekskul === item
            ).length

            return {
                name: item,
                siswa: total,
            }

        })

    }, [data])

    // =========================
    // LOGIN PAGE
    // =========================

    if (!isLogin) {

        return (

            <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 flex items-center justify-center p-6">

                <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden">

                    <div className="bg-blue-600 text-white p-10 text-center">

                        <div className="flex justify-center mb-4">

                            <div className="bg-white/20 p-5 rounded-full">

                                <FaSchool className="text-5xl" />

                            </div>

                        </div>

                        <h1 className="text-4xl font-black">
                            JINGGA
                        </h1>

                        <p className="text-blue-100 mt-2 text-lg">
                            School Activity
                        </p>

                    </div>

                    <div className="p-8 space-y-5">

                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) =>
                                setUsername(e.target.value)
                            }
                            className="w-full border-2 border-gray-200 p-4 rounded-2xl outline-none focus:border-blue-500"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            className="w-full border-2 border-gray-200 p-4 rounded-2xl outline-none focus:border-blue-500"
                        />

                        <button
                            onClick={handleLogin}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl font-black text-lg transition"
                        >
                            LOGIN
                        </button>

                    </div>

                </div>

            </div>

        )

    }

    // =========================
    // DASHBOARD
    // =========================

    return (

        <div className="min-h-screen bg-gray-100">

            <div className="flex">

                {/* SIDEBAR */}
                <div className="w-[280px] min-h-screen bg-blue-700 text-white p-6 hidden md:block">

                    <h1 className="text-3xl font-black">
                        JINGGA
                    </h1>

                    <p className="text-blue-200 mt-2">
                        School Activity
                    </p>

                    <div className="mt-10 space-y-4">

                        <div className="bg-white/20 p-4 rounded-2xl font-bold">
                            Dashboard
                        </div>

                        <div className="bg-white/10 p-4 rounded-2xl">
                            Data Absensi
                        </div>

                        <div className="bg-white/10 p-4 rounded-2xl">
                            Statistik
                        </div>

                    </div>

                    <button
                        onClick={handleLogout}
                        className="mt-10 w-full bg-white text-blue-700 p-4 rounded-2xl font-black flex items-center justify-center gap-3"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>

                </div>

                {/* CONTENT */}
                <div className="flex-1">

                    {/* HEADER */}
                    <div className="bg-white p-6 shadow-md flex justify-between items-center">

                        <div>

                            <h1 className="text-3xl font-black text-blue-700">
                                Dashboard Ekskul
                            </h1>

                            <p className="text-gray-500 mt-1">
                                Sistem Absensi Ekstrakurikuler
                            </p>

                        </div>

                        <div className="bg-blue-600 text-white px-5 py-3 rounded-2xl font-bold">
                            {role}
                        </div>

                    </div>

                    <div className="p-8">

                        {/* CARD */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

                            <div className="bg-white p-6 rounded-3xl shadow-lg">
                                <p className="text-gray-500">
                                    Total Ekskul
                                </p>

                                <div className="flex justify-between items-center mt-4">

                                    <h1 className="text-5xl font-black text-blue-600">
                                        {daftarEkskul.length}
                                    </h1>

                                    <FaBook className="text-5xl text-blue-500" />

                                </div>

                            </div>

                            <div className="bg-white p-6 rounded-3xl shadow-lg">
                                <p className="text-gray-500">
                                    Total Siswa
                                </p>

                                <div className="flex justify-between items-center mt-4">

                                    <h1 className="text-5xl font-black text-green-600">
                                        {totalSiswa}
                                    </h1>

                                    <FaUsers className="text-5xl text-green-500" />

                                </div>

                            </div>

                            <div className="bg-white p-6 rounded-3xl shadow-lg">
                                <p className="text-gray-500">
                                    Total Hadir
                                </p>

                                <div className="flex justify-between items-center mt-4">

                                    <h1 className="text-5xl font-black text-purple-600">
                                        {totalHadir}
                                    </h1>

                                    <FaClipboardCheck className="text-5xl text-purple-500" />

                                </div>

                            </div>

                        </div>

                        {/* FORM */}
                        <div className="bg-white p-6 rounded-3xl shadow-lg mb-8">

                            <h1 className="text-2xl font-black text-blue-600 mb-5">
                                Input Absensi
                            </h1>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                                <select
                                    value={ekskul}
                                    onChange={(e) =>
                                        setEkskul(e.target.value)
                                    }
                                    className="border-2 p-4 rounded-2xl"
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
                                    className="border-2 p-4 rounded-2xl"
                                />

                                <input
                                    type="text"
                                    placeholder="Kelas"
                                    value={kelas}
                                    onChange={(e) =>
                                        setKelas(e.target.value)
                                    }
                                    className="border-2 p-4 rounded-2xl"
                                />

                                <button
                                    onClick={tambahAbsensi}
                                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black"
                                >
                                    INPUT
                                </button>

                            </div>

                        </div>

                        {/* SEARCH */}
                        <div className="bg-white p-6 rounded-3xl shadow-lg mb-8">

                            <div className="flex items-center gap-3 border-2 rounded-2xl p-4">

                                <FaSearch className="text-gray-400" />

                                <input
                                    type="text"
                                    placeholder="Cari nama / kelas / ekskul..."
                                    value={cari}
                                    onChange={(e) =>
                                        setCari(e.target.value)
                                    }
                                    className="w-full outline-none"
                                />

                            </div>

                        </div>

                        {/* TABLE */}
                        <div className="bg-white p-6 rounded-3xl shadow-lg mb-8 overflow-x-auto">

                            <h1 className="text-2xl font-black text-blue-600 mb-5">
                                Data Absensi
                            </h1>

                            <table className="w-full">

                                <thead>

                                    <tr className="bg-blue-600 text-white">

                                        <th className="p-4">No</th>
                                        <th className="p-4">Nama</th>
                                        <th className="p-4">Kelas</th>
                                        <th className="p-4">Ekskul</th>
                                        <th className="p-4">Hadir</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {dataFilter.map((item, index) => (

                                        <tr
                                            key={item.id}
                                            className="text-center border-b hover:bg-gray-50"
                                        >

                                            <td className="p-4">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-bold">
                                                {item.nama}
                                            </td>

                                            <td className="p-4">
                                                {item.kelas}
                                            </td>

                                            <td className="p-4">
                                                {item.ekskul}
                                            </td>

                                            <td className="p-4 text-green-600 font-black">
                                                {item.hadir}x
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                        {/* CHART */}
                        <div className="bg-white p-6 rounded-3xl shadow-lg">

                            <h1 className="text-2xl font-black text-blue-600 mb-6">
                                Statistik Ekskul
                            </h1>

                            <div style={{ width: "100%", height: 400 }}>

                                <ResponsiveContainer>

                                    <BarChart data={chartData}>

                                        <CartesianGrid strokeDasharray="3 3" />

                                        <XAxis dataKey="name" />

                                        <YAxis />

                                        <Tooltip />

                                        <Bar dataKey="siswa" />

                                    </BarChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default Ekskul