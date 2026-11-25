import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

function MainLayout() {
    return (
        <div className="container-fluid bg-light min-vh-100 p-0">

            <div className="d-flex">

                {/* Sidebar */}
                <aside className="sidebar-wrapper">
                    <Sidebar />
                </aside>

                {/* Main Content */}
                <div className="main-wrapper">

                    <Navbar />

                    <main className="p-4">
                        <Outlet />
                    </main>

                </div>

            </div>

        </div>
    )
}

export default MainLayout