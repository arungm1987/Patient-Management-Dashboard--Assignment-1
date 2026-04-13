import { AddPatient } from './components/AddPatient'
import { PatientGrid } from './components/PatientGrid'
import { PatientSummary } from './components/PatientSummary'
import { usePatients } from './hooks/usePatients'
import { usePatientCount } from './hooks/usePatientCount'

function App() {
  const {
    patients,
    filteredPatients,
    searchTerm,
    setSearchTerm,
    searchField,
    setSearchField,
    addPatient,
  } = usePatients()
  const totalCount = usePatientCount(patients)

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Patient Management Dashboard</h1>
      </header>

      <div className="layout">
        <div className="left-column">
          <AddPatient onAddPatient={addPatient} />
        </div>

        <div className="right-column">
          <PatientSummary count={totalCount} />
          <PatientGrid
            patients={filteredPatients}
            searchTerm={searchTerm}
            searchField={searchField}
            onSearchChange={setSearchTerm}
            onSearchFieldChange={setSearchField}
          />
        </div>
      </div>
    </main>
  )
}

export default App