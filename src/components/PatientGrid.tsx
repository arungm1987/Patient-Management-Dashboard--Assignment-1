import type { Patient } from '../types/patients'

interface PatientGridProps {
    patients: Patient[]
    searchTerm: string
    searchField: 'patientName' | 'diagnosis'
    onSearchChange: (value: string) => void
    onSearchFieldChange: (value: 'patientName' | 'diagnosis') => void
}

export const PatientGrid = ({
    patients,
    searchTerm,
    searchField,
    onSearchChange,
    onSearchFieldChange,
}: PatientGridProps) => {
    return (
        <section className="card">
            <div className="grid-header">
                <h2>Patient Records</h2>

                <label>
                    Search by
                    <select
                        value={searchField}
                        onChange={(event) =>
                            onSearchFieldChange(event.target.value as 'patientName' | 'diagnosis')
                        }
                    >
                        <option value="patientName">Name</option>
                        <option value="diagnosis">Diagnosis</option>
                    </select>
                </label>

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder={`Search by ${searchField === 'patientName' ? 'name' : 'diagnosis'}`}
                />
            </div>

            {patients.length === 0 ? (
                <p className="status-text">Still loading</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Diagnosis</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map((patient) => (
                            <tr key={patient.patientId}>
                                <td>{patient.patientId}</td>
                                <td>{patient.patientName}</td>
                                <td>{patient.diagnosis}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    )
}