const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");

// Employee, Technician, and Admin can create tickets
router.post("/", protect, authorize("Employee", "Technician", "Admin"), createTicket);

// Any logged-in user can view tickets (we'll improve this later)
router.get("/", protect, getTickets);

// Any logged-in user can view a single ticket
router.get("/:id", protect, getTicketById);

// Only Technician and Admin can update tickets
router.put("/:id", protect, authorize("Technician", "Admin"), updateTicket);

// Only Admin can delete tickets
router.delete("/:id", protect, authorize("Admin"), deleteTicket);

module.exports = router;