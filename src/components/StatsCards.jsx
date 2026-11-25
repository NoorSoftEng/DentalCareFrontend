
function StatsCards({ stats }) {
    const items = [
        {
            title: "Total Patients",
            value: stats.totalPatients,
            icon: "fa-users",
            color: "primary"
        },
        {
            title: "Today's Appointments",
            value: stats.todayAppointments,
            icon: "fa-calendar-check",
            color: "success"
        },
        {
            title: "Completed",
            value: stats.completed,
            icon: "fa-circle-check",
            color: "info"
        },
        {
            title: "Pending",
            value: stats.pending,
            icon: "fa-clock",
            color: "warning"
        }
    ]

    return (
        <div className="row g-3">
            {items.map((item, index) => (
                <div className="col-12 col-sm-6 col-xl-3" key={index}>
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-secondary mb-2">
                                        {item.title}
                                    </p>

                                    <h3 className="fw-bold mb-0">
                                        {item.value}
                                    </h3>
                                </div>

                                <div className={`bg-${item.color} bg-opacity-10 text-${item.color} rounded-3 p-3`}>
                                    <i className={`fa-solid ${item.icon} fs-4`}></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default StatsCards
