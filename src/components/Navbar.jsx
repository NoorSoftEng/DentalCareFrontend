
function Navbar() {
    return (
        <nav className="navbar bg-white shadow-sm px-4 py-3">

            {/* Page Title */}
            <div>
                <h4 className="fw-bold mb-0">Dashboard</h4>
                <small className="text-secondary">
                    Welcome back to DentalCare!
                </small>
            </div>

            {/* Right Side */}
            <div className="d-flex align-items-center gap-3">

                {/* Notifications */}
                <button className="btn btn-light position-relative">
                    <i className="fa-regular fa-bell fs-5"></i>

                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        2
                    </span>
                </button>

                {/* User Profile */}
                <div className="d-flex align-items-center gap-2">

                    <div className="bg-primary text-white rounded-circle d-flex justify-content-center align-items-center"
                        style={{ width: "40px", height: "40px" }}>
                        <i className="fa-solid fa-user"></i>
                    </div>

                    <span className="fw-semibold d-block">
                        {JSON.parse(localStorage.getItem('user') || '{}').name || 'User'}
                    </span>

                    <small className="text-secondary">
                        {JSON.parse(localStorage.getItem('user') || '{}').role || 'Administrator'}
                    </small>

                </div>

            </div>

        </nav>
    )
}

export default Navbar
