const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const reservationRoutes = require("./routes/reservationRoutes");

app.use("/api/reservations", reservationRoutes);

app.get("/", (req, res) => {
    res.send("Restaurant Reservation API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});