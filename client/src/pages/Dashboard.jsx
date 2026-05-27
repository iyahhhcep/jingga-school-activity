import { Link } from "react-router-dom"

import {
    FaUsers,
    FaClipboardCheck,
    FaSchool,
    FaUserShield,
    FaChartBar,
    FaFilePdf,
    FaArrowRight,
} from "react-icons/fa"

function Dashboard({

    totalEkskul = 9,
    totalSiswa = 0,
    totalHadir = 0,
    role = "ADMIN",

}) {

    const waktu = new Date().toLocaleString(
        "id-ID",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }
    )

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50">

            {/* HEADER */}

            <div className="bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500 text-white shadow-2xl">

                <div className="max-w-7xl mx-auto px-6 py-10">

                    <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

                        {/* LEFT */}

                        <div>

                            <div className="flex items-center gap-4">

                                <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-lg border border-white/30">

                                    <FaSchool className="text-5xl" />

                                </div>

                                <div>

                                    <h1 className="text-5xl md:text-6xl font-black tracking-wide">
                                        JINGGA
                                    </h1>

                                    <p className="text-blue-100 text-xl mt-2">
                                        School Activity Dashboard
                                    </p>

                                </div>

                            </div>

                            <p className="mt-6 text-blue-100 text-sm md:text-base">
                                {waktu}
                            </p>

                        </div>

                        {/* RIGHT */}

                        <div className="bg-white/20 backdrop-blur-xl px-8 py-6 rounded-[30px] border border-white/30 shadow-xl">

                            <div className="flex items-center gap-4">

                                <div className="bg-white/20 p-4 rounded-2xl">

                                    <FaUserShield className="text-4xl" />

                                </div>

                                <div>

                                    <p className="text-blue-100 text-sm">
                                        Login Sebagai
                                    </p>

                                    <h1 className="font-black text-2xl mt-1">
                                        {role}
                                    </h1>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* CONTENT */}

            <div className="max-w-7xl mx-auto p-6 md:p-8">

                {/* CARD STATISTIK */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

                    {/* CARD 1 */}

                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[35px] p-8 text-white shadow-2xl hover:scale-105 duration-300">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-blue-100 text-lg">
                                    Total Ekskul
                                </p>

                                <h1 className="text-6xl font-black mt-4">
                                    {totalEkskul}
                                </h1>

                            </div>

                            <FaSchool className="text-8xl opacity-20" />

                        </div>

                    </div>

                    {/* CARD 2 */}

                    <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-[35px] p-8 text-white shadow-2xl hover:scale-105 duration-300">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-green-100 text-lg">
                                    Total Siswa
                                </p>

                                <h1 className="text-6xl font-black mt-4">
                                    {totalSiswa}
                                </h1>

                            </div>

                            <FaUsers className="text-8xl opacity-20" />

                        </div>

                    </div>

                    {/* CARD 3 */}

                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-[35px] p-8 text-white shadow-2xl hover:scale-105 duration-300">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-purple-100 text-lg">
                                    Total Kehadiran
                                </p>

                                <h1 className="text-6xl font-black mt-4">
                                    {totalHadir}x
                                </h1>

                            </div>

                            <FaClipboardCheck className="text-8xl opacity-20" />

                        </div>

                    </div>

                </div>

                {/* MENU */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

                    {/* MENU ABSENSI */}

                    <Link
                        to="/absensi"
                        className="bg-white rounded-[35px] p-8 shadow-xl hover:scale-105 duration-300 border border-gray-100"
                    >

                        <div className="flex justify-between items-center mb-6">

                            <div className="bg-blue-100 p-5 rounded-3xl">

                                <FaClipboardCheck className="text-4xl text-blue-600" />

                            </div>

                            <FaArrowRight className="text-2xl text-gray-400" />

                        </div>

                        <h1 className="text-3xl font-black text-gray-800">
                            Data Absensi
                        </h1>

                        <p className="text-gray-500 mt-4 leading-relaxed">
                            Kelola data absensi ekstrakurikuler
                            siswa secara realtime dan modern.
                        </p>

                    </Link>

                    {/* MENU STATISTIK */}

                    <Link
                        to="/statistik"
                        className="bg-white rounded-[35px] p-8 shadow-xl hover:scale-105 duration-300 border border-gray-100"
                    >

                        <div className="flex justify-between items-center mb-6">

                            <div className="bg-green-100 p-5 rounded-3xl">

                                <FaChartBar className="text-4xl text-green-600" />

                            </div>

                            <FaArrowRight className="text-2xl text-gray-400" />

                        </div>

                        <h1 className="text-3xl font-black text-gray-800">
                            Statistik
                        </h1>

                        <p className="text-gray-500 mt-4 leading-relaxed">
                            Lihat grafik dan statistik kehadiran
                            siswa ekstrakurikuler.
                        </p>

                    </Link>

                    {/* MENU LAPORAN */}

                    <Link
                        to="/laporan"
                        className="bg-white rounded-[35px] p-8 shadow-xl hover:scale-105 duration-300 border border-gray-100"
                    >

                        <div className="flex justify-between items-center mb-6">

                            <div className="bg-purple-100 p-5 rounded-3xl">

                                <FaFilePdf className="text-4xl text-purple-600" />

                            </div>

                            <FaArrowRight className="text-2xl text-gray-400" />

                        </div>

                        <h1 className="text-3xl font-black text-gray-800">
                            Laporan PDF
                        </h1>

                        <p className="text-gray-500 mt-4 leading-relaxed">
                            Export laporan absensi PDF otomatis
                            untuk kebutuhan sekolah.
                        </p>

                    </Link>

                </div>

                {/* WELCOME */}

                <div className="bg-white rounded-[40px] p-10 shadow-2xl border border-gray-100">

                    <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-5">
                        Selamat Datang 👋
                    </h1>

                    <p className="text-gray-500 text-lg leading-relaxed">

                        Sistem <span className="font-black text-blue-600">
                            JINGGA School Activity
                        </span> digunakan
                        untuk mengelola absensi ekstrakurikuler
                        SMKN 1 Rongga secara digital, modern,
                        cepat, aman, dan efisien.

                    </p>

                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* BOX 1 */}

                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 p-8 rounded-[30px]">

                            <h1 className="font-black text-blue-700 text-2xl mb-3">
                                Monitoring Realtime
                            </h1>

                            <p className="text-gray-600 leading-relaxed">
                                Memantau seluruh data kehadiran siswa
                                ekstrakurikuler secara realtime dan
                                otomatis langsung dari database.
                            </p>

                        </div>

                        {/* BOX 2 */}

                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 p-8 rounded-[30px]">

                            <h1 className="font-black text-green-700 text-2xl mb-3">
                                Laporan Modern
                            </h1>

                            <p className="text-gray-600 leading-relaxed">
                                Cetak laporan PDF profesional untuk
                                kebutuhan sekolah, wali kelas,
                                dan pembina ekstrakurikuler.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default Dashboard