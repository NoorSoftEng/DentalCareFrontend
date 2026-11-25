import PatientsTable from '../components/PatientsTable'
import { useState, useEffect } from 'react'
import {
    getPatients,
    createPatient,
    updatePatient,
    deletePatient
} from '../services/patientService'

function Patients() {
    const [showModal, setShowModal] = useState(false)
    const [patients, setPatients] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [editingPatient, setEditingPatient] = useState(null)

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const data = await getPatients()
                setPatients(data)
            } catch (error) {
                setError('Failed to load patients')
                console.log(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchPatients()
    }, [])

    // Search patients
    const filteredPatients = patients.filter((patient) => {
        return (
            patient.name.toLowerCase().includes(search.toLowerCase()) ||
            patient.email.toLowerCase().includes(search.toLowerCase())
        )
    })

    // Add or Update patient
    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        const patientData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            age: formData.get('age'),
            gender: formData.get('gender'),
            medicalNotes: formData.get('medicalNotes')
        }

        try {
            if (editingPatient) {
                // Update existing patient
                const updatedPatient = await updatePatient(
                    editingPatient._id,
                    patientData
                )

                setPatients(prevPatients =>
                    prevPatients.map(patient =>
                        patient._id === updatedPatient._id
                            ? updatedPatient
                            : patient
                    )
                )

            } else {
                // Add new patient
                const newPatient = await createPatient(patientData)

                setPatients(prevPatients => [...prevPatients, newPatient])
            }

            setShowModal(false)
            setEditingPatient(null)
            e.target.reset()

        } catch (error) {
            console.log(error.response?.data || error.message)
            setError('Failed to save patient')
        }
    }

    // Open modal for editing
    const handleEdit = (patient) => {
        setEditingPatient(patient)
        setShowModal(true)
    }

    // Close modal
    const handleClose = () => {
        setShowModal(false)
        setEditingPatient(null)
    }

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this patient?'
        )

        if (!confirmDelete) return

        setError('')


        try {
            await deletePatient(id)

            setPatients(prevPatients =>
                prevPatients.filter(patient => patient._id !== id)
            )

        } catch (error) {
            console.log(error.response?.data || error.message)
            setError('Failed to delete patient')
        }
    }

    return (
        <div className="p-4">

            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h3 className="fw-bold mb-1">
                        Patients Management
                    </h3>

                    <p className="text-secondary mb-0">
                        Manage your clinic patients
                    </p>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={() => {
                        setEditingPatient(null)
                        setShowModal(true)
                    }}
                >
                    <i className="fa-solid fa-plus me-2"></i>
                    Add New Patient
                </button>

            </div>

            {/* Search */}
            <div className="row mb-3">
                <div className="col-md-6 col-lg-4">

                    <div className="input-group">

                        <span className="input-group-text bg-white">
                            <i className="fa-solid fa-search text-secondary"></i>
                        </span>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search patients..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                </div>
            </div>

            {/* Add / Edit Modal */}
            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 rounded-4 shadow">

                            {/* Modal Header */}
                            <div className="modal-header">

                                <h5 className="modal-title fw-bold">
                                    {editingPatient ? 'Edit Patient' : 'Add New Patient'}
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={handleClose}
                                ></button>

                            </div>

                            {/* Modal Body */}
                            <div className="modal-body">

                                <form onSubmit={handleSubmit}>

                                    {/* Full Name */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Full Name<span className="text-danger">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Enter patient name"
                                            defaultValue={editingPatient?.name || ''}
                                            required
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Email<span className="text-danger">*</span>
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter email"
                                            defaultValue={editingPatient?.email || ''}
                                            required
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Phone<span className="text-danger">*</span>
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            className="form-control"
                                            placeholder="Enter phone number"
                                            defaultValue={editingPatient?.phone || ''}
                                            required
                                        />
                                    </div>

                                    {/* Age & Gender */}
                                    <div className="row">

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Age<span className="text-danger">*</span>
                                            </label>

                                            <input
                                                type="number"
                                                name="age"
                                                className="form-control"
                                                placeholder="Age"
                                                min="1"
                                                max="120"
                                                defaultValue={editingPatient?.age || ''}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Gender<span className="text-danger">*</span>
                                            </label>

                                            <select
                                                className="form-select"
                                                name="gender"
                                                defaultValue={editingPatient?.gender || ''}
                                                required
                                            >
                                                <option value="" disabled>
                                                    Select Gender
                                                </option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                            </select>
                                        </div>

                                    </div>

                                    {/* Medical Notes */}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Medical Notes
                                        </label>

                                        <textarea
                                            name="medicalNotes"
                                            className="form-control"
                                            rows="3"
                                            placeholder="Enter medical notes..."
                                            defaultValue={editingPatient?.medicalNotes || ''}
                                        ></textarea>
                                    </div>

                                    {/* Modal Buttons */}
                                    <div className="d-flex justify-content-end gap-2">

                                        <button
                                            type="button"
                                            className="btn btn-light"
                                            onClick={handleClose}>
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                        >
                                            {editingPatient ? 'Update Patient' : 'Save Patient'}
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Loading */}
            {loading && (
                <p className="text-center text-secondary mt-4">
                    Loading patients...
                </p>
            )}

            {/* Error */}
            {error && (
                <div className="alert alert-danger mt-4">
                    {error}
                </div>
            )}
            {/* Patients Table */}
            <PatientsTable
                patients={filteredPatients}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

        </div>
    )
}

export default Patients
