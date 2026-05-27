import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Absensi from "./pages/Absensi"
import Statistik from "./pages/Statistik"
import Laporan from "./pages/Laporan"

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Dashboard />}
                />

                <Route
                    path="/absensi"
                    element={<Absensi />}
                />

                <Route
                    path="/statistik"
                    element={<Statistik />}
                />

                <Route
                    path="/laporan"
                    element={<Laporan />}
                />

            </Routes>

        </BrowserRouter>

    )

}

export default App