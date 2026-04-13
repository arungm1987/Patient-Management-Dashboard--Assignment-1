import { useMemo, useState } from 'react'
import type { Patient } from '../types/patients'

export const usePatients = () => {
    const [patients, setPatients] = useState<Patient[]>([])
    const [searchTerm, setSearchTerm] = useState('')
    const [searchField, setSearchField] = useState<'patientName' | 'diagnosis'>(
        'patientName',
    )

    const filteredPatients = useMemo(() => {
        const normalized = searchTerm.trim().toLowerCase()

        if (!normalized) {
            return patients
        }

        return patients.filter((patient) => {
            const fieldValue = patient[searchField].toLowerCase()
            return fieldValue.includes(normalized)
        })
    }, [patients, searchTerm, searchField])

    const addPatient = (patient: Patient) => {
        setPatients((prev) => [...prev, patient])
    }

    return {
        patients,
        filteredPatients,
        searchTerm,
        setSearchTerm,
        searchField,
        setSearchField,
        addPatient,
    }
}