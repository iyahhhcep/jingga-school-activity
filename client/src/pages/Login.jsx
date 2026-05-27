import { useState } from "react"

function Login({ setIsLogin, setRole }) {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = () => {

        // LOGIN ADMIN
        if (
            username.toUpperCase() === "ADMIN" &&
            password === "12345"
        ) {

            localStorage.setItem("login", "true")
            localStorage.setItem("role", "admin")

            setRole("admin")
            setIsLogin(true)

            return
        }

        // LOGIN PEMBINA
        if (
            username.toUpperCase() === "PEMBINA" &&
            password === "12345"
        ) {

            localStorage.setItem("login", "true")
            localStorage.setItem("role", "pembina")

            setRole("pembina")
            setIsLogin(true)

            return
        }

        alert("Username atau password salah")

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-blue-100">

            <div className="bg-white p-10 rounded-3xl shadow-2xl w-[400px]">

                <h1 className="text-4xl font-bold text-center text-blue-600 mb-2">
                    JINGGA
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    School Activity
                </p>

                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.toUpperCase())}
                        className="w-full border p-4 rounded-xl outline-none focus:border-blue-500 uppercase"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border p-4 rounded-xl outline-none focus:border-blue-500"
                    />

                    <button
                        onClick={handleLogin}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-bold"
                    >
                        LOGIN
                    </button>

                </div>

                <div className="mt-6 text-sm text-gray-500 text-center">

                    <p>ADMIN / 12345</p>
                    <p>PEMBINA / 12345</p>

                </div>

            </div>

        </div>

    )

}

export default Login