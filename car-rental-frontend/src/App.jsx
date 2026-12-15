
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cars, setCars] = useState([])
  const [selectedCar, setSelectedCar] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8081/api/cars')
      .then(response => response.json())
      .then(data => setCars(data))
      .catch(error => console.error('Error:', error))
  }, [])

  const handleBooking = () => {
    const customerName = document.getElementById('customerName').value
    const startDate = document.getElementById('startDate').value
    const endDate = document.getElementById('endDate').value

    if (!customerName || !startDate || !endDate) {
      alert('Please fill in all fields!')
      return
    }

    if (endDate <= startDate) {
      alert('End date must be after start date!')
      return
    }

    alert('Booking form works! Booking functionality comes next.')
  }

  return (
    <div>
      <header>
        <h1>Car Rental</h1>
      </header>

      <section className="hero">
        <h2>Find Your Perfect Car</h2>
        <p>Rent your dream car at the best price.</p>
      </section>

      <section className="cars">
        <h2>Our Available Cars</h2>

        {cars.filter(car => car.available).map(car => (
          <div className="car-card" key={car.id}>
            <h3>{car.brand} {car.model}</h3>
            <p>{car.pricePerDay} kr / day</p>
            <p>Available</p>

            <button
              className="book-button"
              onClick={() => setSelectedCar(car)}
            >
              Book Now
            </button>
          </div>
        ))}
      </section>

      {selectedCar && (
        <div className="booking-form">
          <h2>
            Book {selectedCar.brand} {selectedCar.model}
          </h2>

          <input
            type="text"
            placeholder="Your name"
            id="customerName"
          />

          <input
            type="date"
            id="startDate"
          />

          <input
            type="date"
            id="endDate"
          />

          <button
            className="book-button"
            onClick={handleBooking}
          >
            Confirm Booking
          </button>

          <button onClick={() => setSelectedCar(null)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}

export default App
