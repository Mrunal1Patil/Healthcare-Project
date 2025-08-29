import { useLocation , useNavigate} from 'react-router-dom';
import Navbar from '../components/Navbar';

function DoctorList() {
  const location = useLocation();
  const specialty = location.state?.specialty || 'General Physician';
  const navigate = useNavigate();

  // Fake data for now
  const allDoctors = [
    { id: 1, name: "Dr.Sharma", specialty: "Cardiologist", experience: "10 years", available: "Mon–Fri" },
    { id: 2, name: "Dr. John Patel", specialty: "Dentist", experience: "8 years", available: "Tue–Sat" },
    { id: 3, name: "Dr. A Khan", specialty: "Neurologist", experience: "6 years", available: "Mon–Thu" },
    { id: 4, name: "Dr. Raj Mehta", specialty: "General Physician", experience: "12 years", available: "Daily" },
  ];

  const filteredDoctors = allDoctors.filter(doc => doc.specialty === specialty);

  const handleBook = (doctor) => {
    localStorage.setItem('selectedDoctor', JSON.stringify(doctor));
    navigate('/book');
  };
  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h3 className="mb-4 text-center">Available {specialty}s</h3>
        <div className="row justify-content-center">
          {filteredDoctors.map(doc => (
            <div key={doc.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{doc.name}</h5>
                  <p className="card-text"><strong>Specialty:</strong> {doc.specialty}</p>
                  <p className="card-text"><strong>Experience:</strong> {doc.experience}</p>
                  <p className="card-text"><strong>Available:</strong> {doc.available}</p>
                  <button className="btn btn-primary w-100" onClick={() => handleBook(doc)}>
  Book Appointment
</button>
                </div>
              </div>
            </div>
          ))}
          {filteredDoctors.length === 0 && (
            <p className="text-center text-muted">No doctors found for this specialty.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default DoctorList;