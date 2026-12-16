
import { useState, useEffect } from 'react'
import './App.css'

const CAR_API = 'http://localhost:8081/api/cars'
const BOOKING_API = 'http://localhost:8082/api/bookings'
const DETAIL_API = 'http://localhost:8082/api/booking-details'

function App() {
  const [cars, setCars] = useState([])
  const [bookings, setBookings] = useState([])
  const [selectedCar, setSelectedCar] = useState(null)

  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [pricePerDay, setPricePerDay] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [editingCarId, setEditingCarId] = useState(null)

  const [customerName, setCustomerName] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const loadCars = async () => {
    try {
      const response = await fetch(CAR_API)
      if (!response.ok) throw new Error('Could not load cars')
      setCars(await response.json())
    } catch (error) {
      console.error(error)
      alert('Could not load cars. Check that Car Service is running.')
    }
  }

  const loadBookings = async () => {
    try {
      const response = await fetch(BOOKING_API)
      if (!response.ok) throw new Error('Could not load bookings')
      setBookings(await response.json())
    } catch (error) {
      console.error(error)
      alert('Could not load bookings. Check that Booking Service is running.')
    }
  }

  useEffect(() => {
    loadCars()
    loadBookings()
  }, [])

  const clearCarForm = () => {
    setBrand('')
    setModel('')
    setPricePerDay('')
    setCategoryId('')
    setEditingCarId(null)
  }

  const saveCar = async () => {
    if (!brand || !model || !pricePerDay || !categoryId) {
      alert('Please fill in all car fields.')
      return
    }

    const carData = {
      brand,
      model,
      pricePerDay: Number(pricePerDay),
      available: true,
      category: { id: Number(categoryId) }
    }

    try {
      const response = await fetch(
        editingCarId ? `${CAR_API}/${editingCarId}` : CAR_API,
        {
          method: editingCarId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(carData)
        }
      )

      if (!response.ok) throw new Error('Could not save car')

      alert(editingCarId ? 'Car updated!' : 'Car added!')
      clearCarForm()
      await loadCars()
    } catch (error) {
      console.error(error)
      alert('Could not save car. Check the category ID and backend.')
    }
  }

  const editCar = (car) => {
    setEditingCarId(car.id)
    setBrand(car.brand)
    setModel(car.model)
    setPricePerDay(String(car.pricePerDay))
    setCategoryId(String(car.category?.id || ''))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteCar = async (id) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return

    try {
      const response = await fetch(`${CAR_API}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Could not delete car')

      alert('Car deleted!')
      await loadCars()
    } catch (error) {
      console.error(error)
      alert('Could not delete car.')
    }
  }

  const handleBooking = async () => {
    if (!customerName || !startDate || !endDate) {
      alert('Please fill in all booking fields!')
      return
    }

    if (endDate <= startDate) {
      alert('End date must be after start date!')
      return
    }

    const numberOfDays = Math.ceil(
      (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)
    )

    try {
      const response = await fetch(BOOKING_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          startDate,
          endDate,
          status: 'CONFIRMED'
        })
      })

      if (!response.ok) throw new Error('Could not create booking')

      const booking = await response.json()

      const detailResponse = await fetch(DETAIL_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carId: selectedCar.id,
          dailyPrice: selectedCar.pricePerDay,
          numberOfDays,
          booking: { id: booking.id }
        })
      })

      if (!detailResponse.ok) {
        throw new Error('Booking created, but booking details could not be saved')
      }

      alert('Booking created successfully!')
      setSelectedCar(null)
      setCustomerName('')
      setStartDate('')
      setEndDate('')
      await loadBookings()
    } catch (error) {
      console.error(error)
      alert(error.message)
    }
  }

  const editBooking = async (booking) => {
    const newName = window.prompt('Customer name:', booking.customerName)
    if (newName === null) return

    const newStartDate = window.prompt('Start date (YYYY-MM-DD):', booking.startDate)
    if (newStartDate === null) return

    const newEndDate = window.prompt('End date (YYYY-MM-DD):', booking.endDate)
    if (newEndDate === null) return

    const newStatus = window.prompt('Status:', booking.status)
    if (newStatus === null) return

    if (!newName || newEndDate <= newStartDate) {
      alert('Please enter valid booking information.')
      return
    }

    try {
      const response = await fetch(`${BOOKING_API}/${booking.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: newName,
          startDate: newStartDate,
          endDate: newEndDate,
          status: newStatus
        })
      })

      if (!response.ok) throw new Error('Could not update booking')

      alert('Booking updated!')
      await loadBookings()
    } catch (error) {
      console.error(error)
      alert('Could not update booking.')
    }
  }

  const deleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return

    try {
      // Remove the booking details first.
      const detailsResponse = await fetch(`${DETAIL_API}/booking/${id}`)
      if (!detailsResponse.ok) throw new Error('Could not load booking details')

      const details = await detailsResponse.json()

      for (const detail of details) {
        const deleteResponse = await fetch(`${DETAIL_API}/${detail.id}`, {
          method: 'DELETE'
        })
        if (!deleteResponse.ok) throw new Error('Could not delete booking details')
      }

      const response = await fetch(`${BOOKING_API}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Could not delete booking')

      alert('Booking deleted!')
      await loadBookings()
    } catch (error) {
      console.error(error)
      alert('Could not delete booking. Check the booking-details API.')
    }
  }

  return (
    <div>
      <header>
        <h1>CAR RENTAL</h1>
      </header>

      <section className="hero">
        <h2>Find Your Perfect Car</h2>
        <p>Rent your dream car at the best price.</p>
      </section>

      <section>
        <h2>{editingCarId ? 'Edit Car' : 'Add a New Car'}</h2>

        <input
          type="text"
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          type="text"
          placeholder="Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price per day"
          value={pricePerDay}
          onChange={(e) => setPricePerDay(e.target.value)}
        />

        <input
          type="number"
          placeholder="Category ID"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        />

        <button onClick={saveCar}>
          {editingCarId ? 'Save Changes' : 'Add Car'}
        </button>

        {editingCarId && (
          <button onClick={clearCarForm}>Cancel Edit</button>
        )}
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

            <button onClick={() => editCar(car)}>
              Edit
            </button>

            <button onClick={() => deleteCar(car.id)}>
              Delete
            </button>
          </div>
        ))}
      </section>

      <section>
        <h2>Our Bookings</h2>

        <button onClick={loadBookings}>Refresh Bookings</button>

        {bookings.map(booking => (
          <div className="car-card" key={booking.id}>
            <p>Customer: {booking.customerName}</p>
            <p>Start: {booking.startDate}</p>
            <p>End: {booking.endDate}</p>
            <p>Status: {booking.status}</p>

            <button onClick={() => editBooking(booking)}>
              Edit Booking
            </button>

            <button onClick={() => deleteBooking(booking.id)}>
              Delete Booking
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
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          <button className="book-button" onClick={handleBooking}>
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
