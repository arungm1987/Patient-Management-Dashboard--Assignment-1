import { useMemo } from 'react'
import type { Patient } from '../types/patients'

export const usePatientCount = (patients: Patient[]) =>
    useMemo(() => patients.length, [patients])