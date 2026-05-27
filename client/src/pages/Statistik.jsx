import { useEffect, useMemo, useState } from "react"
import axios from "axios"

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
} from "recharts"

import {
    FaChartBar,
} from "react-icons/fa"

function Statistik() {

    const [data, setData] = useState([])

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
    // CHART DATA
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

    const COLORS = [

        "#2563eb",
        "#16a34a",
        "#9333ea",
        "#ea580c",
        "#dc2626",
        "#0891b2",
        "#7c3aed",
        "#ca8a04",
        "#db2777",

    ]

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            {/* HEADER */}

            <div className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white p-8 rounded-[35px] shadow-2xl mb-8">

                <div className="flex items-center gap-5">

                    <div className="bg-white/20 p-5 rounded-3xl">

                        <FaChartBar className="text-5xl" />

                    </div>

                    <div>

                        <h1 className="text-5xl font-black">
                            STATISTIK
                        </h1>

                        <p className="text-blue-100 mt-2">
                            Grafik Data Ekstrakurikuler
                        </p>

                    </div>

                </div>

            </div>

            {/* BAR CHART */}

            <div className="bg-white p-8 rounded-[35px] shadow-xl mb-8">

                <h1 className="text-3xl font-black text-blue-700 mb-6">
                    Grafik Jumlah Siswa
                </h1>

                <div style={{ width: "100%", height: 400 }}>

                    <ResponsiveContainer>

                        <BarChart data={chartData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="siswa"
                                radius={[10, 10, 0, 0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* PIE CHART */}

            <div className="bg-white p-8 rounded-[35px] shadow-xl">

                <h1 className="text-3xl font-black text-purple-700 mb-6">
                    Persentase Ekskul
                </h1>

                <div style={{ width: "100%", height: 450 }}>

                    <ResponsiveContainer>

                        <PieChart>

                            <Pie
                                data={chartData}
                                dataKey="siswa"
                                nameKey="name"
                                outerRadius={150}
                                label
                            >

                                {chartData.map(
                                    (entry, index) => (

                                        <Cell
                                            key={index}
                                            fill={
                                                COLORS[
                                                index %
                                                COLORS.length
                                                ]
                                            }
                                        />

                                    )
                                )}

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>

    )

}

export default Statistik