
function PatientsTable({ patients, onEdit, onDelete }) {
    return (
        <div className="card border-0 shadow-sm mt-4">
            <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">

                    <thead className="table-light">
                        <tr>
                            <th>#</th>
                            <th>Patient Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {patients.map((patient, index) => (
                            <tr key={patient._id}>
                                <td>{index + 1}</td>
                                <td className="fw-semibold">{patient.name}</td>
                                <td>{patient.email}</td>
                                <td>{patient.phone}</td>
                                <td>{patient.age}</td>
                                <td>{patient.gender}</td>

                                <td>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-outline-warning"
                                            onClick={() => onEdit(patient)}
                                        >
                                            <i className="fa-solid fa-pen"></i>
                                        </button>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => onDelete(patient._id)}                                        >
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {patients.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center text-secondary py-4">
                                    No patients found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>
        </div>
    )
}

export default PatientsTable
