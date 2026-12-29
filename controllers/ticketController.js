
const Ticket = require("../models/Ticket");
const mongoose = require("mongoose");

// CREATE TICKET
exports.createTicket = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            !title.trim() ||
            !description.trim() ||
            !category
        ) {
            return res.status(400).json({
                success: false,
                message: "Title, description and category are required"
            });
        }

        const ticket = await Ticket.create({
            title: title.trim(),
            description: description.trim(),
            category,
            priority: priority || "Low",
            createdBy: req.user.email
        });

        res.status(201).json({
            success: true,
            message: "Ticket Created Successfully",
            ticket
        });

    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            success: false,
            message: error.name === "ValidationError"
                ? error.message
                : "Failed to create ticket"
        });
    }
};


// GET ALL TICKETS
exports.getTickets = async (req, res) => {
    try {
        let filter = {};

        if (req.user.role === "Employee") {
            filter.createdBy = req.user.email;
        }

        const tickets = await Ticket.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: tickets.length,
            tickets
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve tickets"
        });
    }
};


// GET SINGLE TICKET
exports.getTicketById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            });
        }

        let filter = { _id: id };

        if (req.user.role === "Employee") {
            filter.createdBy = req.user.email;
        }

        const ticket = await Ticket.findOne(filter);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            ticket
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve ticket"
        });
    }
};


// UPDATE TICKET
exports.updateTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            });
        }

        const isAdmin = req.user.role === "Admin";

        const allowedFields = [
            "title",
            "description",
            "category",
            "priority",
            "status"
        ];

        if (isAdmin) {
            allowedFields.push("assignedTo");
        }

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid update fields provided"
            });
        }

        const ticket = await Ticket.findByIdAndUpdate(
            id,
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket Updated Successfully",
            ticket
        });

    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            success: false,
            message: error.name === "ValidationError"
                ? error.message
                : "Failed to update ticket"
        });
    }
};


// DELETE TICKET
exports.deleteTicket = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket ID"
            });
        }

        const ticket = await Ticket.findByIdAndDelete(id);

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Ticket Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete ticket"
        });
    }
};
