import { useEffect, useState } from "react";
import API from "../services/api";

function ReservationList() {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    try {
      const response = await API.get("/reservations");
      setReservations(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteReservation = async (id) => {
    try {
      await API.delete(`/reservations/${id}`);
      fetchReservations();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return (
    <div>
      <h2>All Reservations</h2>

      {reservations.length === 0 ? (
        <p>No reservations found.</p>
      ) : (
        reservations.map((reservation) => (
          <div key={reservation.id}>
            <p>
              <b>{reservation.customer_name}</b> —{" "}
              {reservation.reservation_date} —{" "}
              {reservation.reservation_time} —{" "}
              Guests: {reservation.guests}
            </p>

            <button onClick={() => deleteReservation(reservation.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ReservationList;