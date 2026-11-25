import { NavLink } from 'react-router-dom'

function Sidebar() {
    return (
        <div className="bg-primary text-white min-vh-100 p-3">

            {/* Logo */}
            <div className="d-flex align-items-center gap-2 mb-5">
                <i className="fa-solid fa-tooth fs-3"></i>
                <h4 className="fw-bold mb-0">DentalCare</h4>
            </div>

            {/* Navigation */}
            <ul className="nav nav-pills flex-column gap-2">

                <li className="nav-item">
                    <NavLink to="/" end className={({ isActive }) =>
                        `nav-link text-white ${isActive ? 'active' : ''}`
                    }>
                        <i className="fa-solid fa-chart-line me-2"></i>
                        Dashboard
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/patients" className={({ isActive }) =>
                        `nav-link text-white ${isActive ? 'active' : ''}`
                    }>
                        <i className="fa-solid fa-users me-2"></i>
                        Patients
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/appointments" className={({ isActive }) =>
                        `nav-link text-white ${isActive ? 'active' : ''}`
                    }>
                        <i className="fa-solid fa-calendar-check me-2"></i>
                        Appointments
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink to="/services" className={({ isActive }) =>
                        `nav-link text-white ${isActive ? 'active' : ''}`
                    }>
                        <i className="fa-solid fa-tooth me-2"></i>
                        Services
                    </NavLink>
                </li>

            </ul>

            {/* Logout */}
            <div className="mt-5">
                <NavLink to="/login" className="nav-link text-white">
                    <i className="fa-solid fa-right-from-bracket me-2"></i>
                    Logout
                </NavLink>
            </div>

        </div>
    )
}

export default Sidebar