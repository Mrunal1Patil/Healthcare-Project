import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';

function BookAppointment() {
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const selected = localStorage.getItem('selectedDoctor');
    if (selected) {
      setDoctor(JSON.parse(selected));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
   
  };

  if (!doctor) return <p className="text-center mt-5">No doctor selected.</p>;

  return (
    <>
      <Navbar />
      <div className="container mt-5" style={{ maxWidth: '600px' }}>
        <h3 className="mb-4">Book Appointment with {doctor.name}</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Choose a date</label>
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Choose a time</label>
            <input
              type="time"
              className="form-control"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-success">Confirm Booking</button>
          </div>
        </form>
        {confirmed && (
          <div className="alert alert-success text-center mt-4">
            Appointment confirmed with {doctor.name} on {date} at {time}.
          </div>
        )}
      </div>
    </>
  );
}

export default BookAppointment;