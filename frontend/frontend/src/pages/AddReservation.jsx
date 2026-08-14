import { useState } from "react";
import API from "../services/api";

function AddReservation() {
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    reservation_date: "",
    reservation_time: "",
    guests: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/reservations", form);

      alert("Reservation Added Successfully!");

      setForm({
        customer_name: "",
        phone: "",
        email: "",
        reservation_date: "",
        reservation_time: "",
        guests: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to add reservation");
    }
  };

  return (
    <div>
      <h2>Make a Reservation</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="customer_name"
          placeholder="Customer Name"
          value={form.customer_name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="reservation_date"
          type="date"
          value={form.reservation_date}
          onChange={handleChange}
          required
        />

        <input
          name="reservation_time"
          type="time"
          value={form.reservation_time}
          onChange={handleChange}
          required
        />

        <input
          name="guests"
          type="number"
          placeholder="Number of Guests"
          value={form.guests}
          onChange={handleChange}
          required
        />

        <button type="submit">Reserve Table</button>
      </form>
    </div>
  );
}

export default AddReservation;