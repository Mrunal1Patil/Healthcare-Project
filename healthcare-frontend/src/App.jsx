import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <div className="container text-center mt-5">
        <h1 className="display-4 text-primary">Healthcare Appointment System</h1>
        <p className="lead text-muted mt-3">
          Welcome to the future of smart healthcare booking!
        </p>
      </div>
    </>
  );
}

export default App;