interface PatientSummaryProps {
    count: number
}

export const PatientSummary = ({ count }: PatientSummaryProps) => {
    return (
        <section className="card summary-card">
            <h2>Summary</h2>
            <p>Total Patients: {count}</p>
        </section>
    )
}