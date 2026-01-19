'use client'

// Client Component pour Mes Étudiants

interface StudentsClientProps {
  students: any[]
}

export function StudentsClient({ students }: StudentsClientProps) {
  function formatDate(timestamp: number) {
    return new Date(timestamp * 1000).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (students.length === 0) {
    return (
      <div className="user-dashboard-content">
        <div className="bg-white p-4 radius-10">
          <h2 className="mb-4">Mes étudiants</h2>
          <div className="text-center py-5">
            <i className="fas fa-users text-muted" style={{ fontSize: '64px' }}></i>
            <p className="text-muted mt-3">
              Aucun étudiant inscrit à vos cours pour le moment.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="user-dashboard-content">
      <div className="bg-white p-4 radius-10">
        <h2 className="mb-4">Mes étudiants ({students.length})</h2>

        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Cours inscrits</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <img
                      src={student.image || '/default-avatar.png'}
                      alt={student.firstName}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                      }}
                    />
                  </td>
                  <td>
                    {student.firstName} {student.lastName}
                  </td>
                  <td>{student.email}</td>
                  <td>
                    <span className="badge bg-primary">
                      {student.courses.length} cours
                    </span>
                    <div className="mt-2">
                      {student.courses.map((course: any, index: number) => (
                        <small key={index} className="d-block text-muted">
                          • {course.title}
                        </small>
                      ))}
                    </div>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-info">
                      <i className="fas fa-envelope"></i> Contacter
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
