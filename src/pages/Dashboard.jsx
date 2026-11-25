
import { useEffect, useState } from 'react'
import StatsCards from "../components/StatsCards"
import AppointmentsTable from "../components/AppointmentsTable"
import { getPatients } from '../services/patientService'
import { getAppointments } from '../services/appointmentService'

function Dashboard() {
    const [stats, setStats] = useState({
        totalPatients: 0,
        todayAppointments: 0,
        completed: 0,
        pending: 0
    })

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [patients, appointments] = await Promise.all([
                    getPatients(),
                    getAppointments()
                ])

                const today = new Date().toDateString()

                const todayAppointments = appointments.filter(
                    appointment =>
                        new Date(appointment.date).toDateString() === today
                )

                setStats({
                    totalPatients: patients.length,
                    todayAppointments: todayAppointments.length,
                    completed: todayAppointments.filter(
                        appointment => appointment.status === 'Completed'
                    ).length,
                    pending: todayAppointments.filter(
                        appointment => appointment.status === 'Scheduled'
                    ).length
                })

            } catch (error) {
                console.log('Failed to fetch dashboard stats:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchStats()
    }, [])

    return (
        <>
            <div className="mb-4">
                <h3 className="fw-bold">Dashboard Overview</h3>
                <p className="text-secondary">
                    Here's what's happening in your clinic today.
                </p>
            </div>

            {loading ? (
                <p>Loading statistics...</p>
            ) : (
                <StatsCards stats={stats} />
            )}

            <AppointmentsTable />
        </>
    )
}

export default Dashboard
