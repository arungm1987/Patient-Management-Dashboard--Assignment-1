import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { Patient } from '../types/patients'

interface AddPatientProps {
    onAddPatient: (patient: Patient) => void
}

const initialState = {
    patientId: '',
    patientName: '',
    diagnosis: '',
}
interface ErrorMap {
    [key: string]: string
}
export const AddPatient = ({ onAddPatient }: AddPatientProps) => {
    const [formData, setFormData] = useState(initialState)
    const [errors, setErrors] = useState<ErrorMap>({})
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const validate = () => {
        const nextErrors: ErrorMap = {}
        const idValue = Number(formData.patientId)

        if (!formData.patientName.trim()) {
            nextErrors.patientName = 'Patient name is required.'
        }

        if (formData.patientId.trim() === '' || Number.isNaN(idValue)) {
            nextErrors.patientId = 'Patient ID must be a number.'
        } else if (idValue < 0) {
            nextErrors.patientId = 'Patient ID cannot be negative.'
        }

        if (!formData.diagnosis.trim()) {
            nextErrors.diagnosis = 'Diagnosis is required.'
        }

        setErrors(nextErrors)
        return Object.keys(nextErrors).length === 0
    }

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!validate()) {
            return
        }

        onAddPatient({
            patientId: Number(formData.patientId),
            patientName: formData.patientName.trim(),
            diagnosis: formData.diagnosis.trim(),
        })

        setFormData(initialState)
        setErrors({})
    }

    return (
        <section className="card">
            <h2>Add Patient</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Patient ID
                    <input
                        type="number"
                        name="patientId"
                        value={formData.patientId}
                        onChange={handleChange}
                    />
                </label>
                {errors.patientId && <p className="error">{errors.patientId}</p>}

                <label>
                    Patient Name
                    <input
                        type="text"
                        name="patientName"
                        value={formData.patientName}
                        onChange={handleChange}
                    />
                </label>
                {errors.patientName && <p className="error">{errors.patientName}</p>}

                <label>
                    Diagnosis
                    <input
                        type="text"
                        name="diagnosis"
                        value={formData.diagnosis}
                        onChange={handleChange}
                    />
                </label>
                {errors.diagnosis && <p className="error">{errors.diagnosis}</p>}

                <button type="submit">Add Patient</button>
            </form>
        </section>
    )
}