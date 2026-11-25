import { useEffect, useState } from 'react'

import {
    getAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    updateAppointmentStatus
} from '../services/appointmentService'

import {
    getPatients,
    createPatient
} from '../services/patientService'

function Appointments() {
    const [appointments, setAppointments] = useState([])
    const [patients, setPatients] = useState([])

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    const [showModal, setShowModal] = useState(false)
    const [patientType, setPatientType] = useState('existing')
    const [editingAppointment, setEditingAppointment] = useState(null)

    // Fetch appointments and patients
    const fetchData = async () => {
        try {
            const appointmentsData = await getAppointments()
            const patientsData = await getPatients()

            setAppointments(appointmentsData)
            setPatients(patientsData)
        } catch (error) {
            console.log(error)
            setError('Failed to load data')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    // Open Add Modal
    const handleAdd = () => {
        setEditingAppointment(null)
        setPatientType('existing')
        setError('')
        setShowModal(true)
    }

    // Open Edit Modal
    const handleEdit = (appointment) => {
        setEditingAppointment(appointment)
        setPatientType('existing')
        setError('')
        setShowModal(true)
    }

    // Close Modal
    const handleClose = () => {
        setShowModal(false)
        setEditingAppointment(null)
        setPatientType('existing')
        setError('')
    }

    // Handle Add and Update
    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        try {
            setSaving(true)
            setError('')

            let patientId

            // Existing Patient
            if (patientType === 'existing') {
                patientId = formData.get('patient')
            }

            // New Patient
            else {
                const patientData = {
                    name: formData.get('name'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    age: Number(formData.get('age')),
                    gender: formData.get('gender'),
                    medicalNotes: formData.get('medicalNotes')
                }

                const newPatient = await createPatient(patientData)

                patientId = newPatient._id
            }

            const appointmentData = {
                patient: patientId,
                date: formData.get('date'),
                time: formData.get('time'),
                reason: formData.get('reason')
            }

            // Update existing appointment
            if (editingAppointment) {
                await updateAppointment(
                    editingAppointment._id,
                    appointmentData
                )
            }

            // Create new appointment
            else {
                await createAppointment(appointmentData)
            }

            await fetchData()

            handleClose()

        } catch (error) {
            console.log(error.response?.data || error.message)

            setError(
                error.response?.data?.message ||
                'Failed to save appointment'
            )
        } finally {
            setSaving(false)
        }
    }

    // Delete Appointment
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this appointment?'
        )

        if (!confirmDelete) return

        try {
            setError('')

            await deleteAppointment(id)

            setAppointments((prevAppointments) =>
                prevAppointments.filter(
                    (appointment) => appointment._id !== id
                )
            )

        } catch (error) {
            console.log(error)
            setError(
                error.response?.data?.message ||
                'Failed to delete appointment'
            )
        }
    }
    //Status Change
    const handleStatusChange = async (id, newStatus) => {
        try {
            setError('')

            const updatedAppointment = await updateAppointmentStatus(id, newStatus)

            setAppointments(prevAppointments =>
                prevAppointments.map(appointment =>
                    appointment._id === id
                        ? updatedAppointment
                        : appointment
                )
            )

        } catch (error) {
            console.log(error)
            setError(
                error.response?.data?.message ||
                'Failed to update appointment status'
            )
        }
    }

    return (
        <div className="container-fluid">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0 mt-2">Appointments</h2>

                <button
                    className="btn btn-primary"
                    onClick={handleAdd}
                >
                    <i className="fa-solid fa-plus me-2"></i>
                    Add Appointment
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Loading */}
            {loading && (
                <p className="text-center mt-4">
                    Loading appointments...
                </p>
            )}

            {/* Appointments Table */}
            {!loading && (
                <div className="table-responsive">

                    <table className="table table-hover align-middle">

                        <thead>
                            <tr>
                                <th>Patient</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Reason</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {appointments.map((appointment) => (
                                <tr key={appointment._id}>

                                    <td>
                                        {appointment.patient?.name}
                                    </td>

                                    <td>
                                        {new Date(
                                            appointment.date
                                        ).toLocaleDateString()}
                                    </td>

                                    <td>
                                        {appointment.time}
                                    </td>

                                    <td>
                                        {appointment.reason}
                                    </td>

                                    <td>
                                        <select
                                            className={`form-select form-select-sm ${appointment.status === 'Completed'
                                                    ? 'border-success text-success'
                                                    : appointment.status === 'Cancelled'
                                                        ? 'border-danger text-danger'
                                                        : 'border-primary text-primary'
                                                }`}
                                            value={appointment.status}
                                            onChange={(e) =>
                                                handleStatusChange(appointment._id, e.target.value)
                                            }
                                        >
                                            <option value="Scheduled">Scheduled</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>

                                    <td>
                                        <div className="d-flex gap-2">

                                            {/* Edit */}
                                            <button
                                                className="btn btn-sm btn-warning"
                                                onClick={() => handleEdit(appointment)}
                                                title="Edit Appointment"
                                            >
                                                <i className="fa-solid fa-pen"></i>
                                            </button>

                                            {/* Delete */}
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(appointment._id)}
                                                title="Delete Appointment"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                    {appointments.length === 0 && (
                        <p className="text-center text-muted">
                            No appointments found.
                        </p>
                    )}

                </div>
            )}

            {/* Add / Edit Modal */}
            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{
                        backgroundColor: 'rgba(0,0,0,0.5)'
                    }}
                >

                    <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">

                        <div className="modal-content">

                            {/* Modal Header */}
                            <div className="modal-header">

                                <h5 className="modal-title">
                                    {editingAppointment
                                        ? 'Edit Appointment'
                                        : 'Add New Appointment'}
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={handleClose}
                                ></button>

                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="modal-body">

                                    {/* Patient Type */}
                                    {!editingAppointment && (
                                        <div className="mb-3">

                                            <label className="form-label">
                                                Patient Type
                                            </label>

                                            <select
                                                className="form-select"
                                                value={patientType}
                                                onChange={(e) =>
                                                    setPatientType(e.target.value)
                                                }
                                            >
                                                <option value="existing">
                                                    Existing Patient
                                                </option>

                                                <option value="new">
                                                    New Patient
                                                </option>

                                            </select>

                                        </div>
                                    )}

                                    {/* Existing Patient */}
                                    {patientType === 'existing' && (
                                        <div className="mb-3">

                                            <label className="form-label">
                                                Select Patient
                                            </label>

                                            <select
                                                name="patient"
                                                className="form-select"
                                                required
                                                defaultValue={
                                                    editingAppointment?.patient?._id || ''
                                                }
                                            >

                                                <option value="" disabled>
                                                    Select Patient
                                                </option>

                                                {patients.map((patient) => (
                                                    <option
                                                        key={patient._id}
                                                        value={patient._id}
                                                    >
                                                        {patient.name}
                                                    </option>
                                                ))}

                                            </select>

                                        </div>
                                    )}

                                    {/* New Patient */}
                                    {patientType === 'new' && (
                                        <>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Full Name
                                                </label>

                                                <input
                                                    type="text"
                                                    name="name"
                                                    className="form-control"
                                                    placeholder="Enter patient name"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Email
                                                </label>

                                                <input
                                                    type="email"
                                                    name="email"
                                                    className="form-control"
                                                    placeholder="Enter email"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Phone
                                                </label>

                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    className="form-control"
                                                    placeholder="Enter phone number"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Age
                                                </label>

                                                <input
                                                    type="number"
                                                    name="age"
                                                    className="form-control"
                                                    min="1"
                                                    max="120"
                                                    required
                                                />
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Gender
                                                </label>

                                                <select
                                                    name="gender"
                                                    className="form-select"
                                                    required
                                                >
                                                    <option value="">
                                                        Select Gender
                                                    </option>

                                                    <option value="Male">
                                                        Male
                                                    </option>

                                                    <option value="Female">
                                                        Female
                                                    </option>

                                                </select>
                                            </div>

                                            <div className="mb-3">
                                                <label className="form-label">
                                                    Medical Notes
                                                </label>

                                                <textarea
                                                    name="medicalNotes"
                                                    className="form-control"
                                                    rows="2"
                                                    placeholder="Optional medical notes"
                                                ></textarea>
                                            </div>

                                        </>
                                    )}

                                    {/* Date */}
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Date
                                        </label>

                                        <input
                                            type="date"
                                            name="date"
                                            className="form-control"
                                            defaultValue={
                                                editingAppointment
                                                    ? editingAppointment.date.slice(0, 10)
                                                    : ''
                                            }
                                            required
                                        />

                                    </div>

                                    {/* Time */}
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Time
                                        </label>

                                        <input
                                            type="time"
                                            name="time"
                                            className="form-control"
                                            defaultValue={
                                                editingAppointment?.time || ''
                                            }
                                            required
                                        />

                                    </div>

                                    {/* Reason */}
                                    <div className="mb-3">

                                        <label className="form-label">
                                            Reason
                                        </label>

                                        <input
                                            type="text"
                                            name="reason"
                                            className="form-control"
                                            placeholder="Enter appointment reason"
                                            defaultValue={
                                                editingAppointment?.reason || ''
                                            }
                                            required
                                        />

                                    </div>

                                </div>

                                {/* Modal Footer */}
                                <div className="modal-footer">

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={handleClose}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={saving}
                                    >
                                        {saving
                                            ? 'Saving...'
                                            : editingAppointment
                                                ? 'Update Appointment'
                                                : 'Save Appointment'}
                                    </button>

                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Appointments
