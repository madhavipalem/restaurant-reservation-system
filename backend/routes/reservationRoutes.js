const express = require("express");

const router = express.Router();

const {
    addReservation,
    getReservations,
    deleteReservation
} = require("../controllers/reservationController");

router.post("/", addReservation);
router.get("/", getReservations);
router.delete("/:id", deleteReservation);

module.exports = router;