
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAppointments } from '../services/appointmentService'

function AppointmentsTable() {
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await getAppointments()

                const today = new Date().toDateString()

                const todayAppointments = data.filter(appointment =>
                    new Date(appointment.date).toDateString() === today
                )

                setAppointments(todayAppointments)

            } catch (error) {
                console.log('Failed to fetch appointments:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchAppointments()
    }, [])

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed':
                return 'success'
            case 'Cancelled':
                return 'danger'
            case 'Scheduled':
                return 'primary'
            default:
                return 'secondary'
        }
    }

    return (
        <div className="card border-0 shadow-sm mt-4">

            <div className="card-header bg-white border-0 p-3">
                <div className="d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0">
                        Today's Appointments
                    </h5>

                    <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => navigate('/appointments')}
                    >
                        View All
                    </button>
                </div>
            </div>

            <div className="card-body p-0">
                <div className="table-responsive">

                    <table className="table table-hover align-middle mb-0">

                        <thead className="table-light">
                            <tr>
                                <th>Patient</th>
                                <th>Time</th>
                                <th>Reason</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-4">
                                        Loading appointments...
                                    </td>
                                </tr>
                            ) : appointments.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-4 text-secondary">
                                        No appointments for today
                                    </td>
                                </tr>
                            ) : (
                                appointments.map(appointment => (
                                    <tr key={appointment._id}>
                                        <td className="fw-semibold">
                                            {appointment.patient?.name || 'Unknown Patient'}
                                        </td>

                                        <td>{appointment.time}</td>

                                        <td>{appointment.reason}</td>

                                        <td>
                                            <span className={`badge bg-${getStatusColor(appointment.status)}-subtle text-${getStatusColor(appointment.status)}`}>
                                                {appointment.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>

                </div>
            </div>

        </div>
    )
}

export default AppointmentsTable
