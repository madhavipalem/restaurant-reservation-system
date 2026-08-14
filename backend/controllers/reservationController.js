const db = require("../config/db");

exports.addReservation = (req, res) => {
    const {
        customer_name,
        phone,
        email,
        reservation_date,
        reservation_time,
        guests
    } = req.body;

    const sql = `
        INSERT INTO reservations
        (customer_name, phone, email, reservation_date, reservation_time, guests)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            customer_name,
            phone,
            email,
            reservation_date,
            reservation_time,
            guests
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Reservation Added Successfully",
                id: result.insertId
            });
        }
    );
};

exports.getReservations = (req, res) => {
    db.query("SELECT * FROM reservations ORDER BY id DESC", (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);
    });
};

exports.deleteReservation = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM reservations WHERE id = ?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Reservation Deleted Successfully"
            });
        }
    );
};