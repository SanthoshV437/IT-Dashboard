const Ticket = require("../models/Ticket");


// CREATE TICKET
exports.createTicket = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            priority,
            createdBy,
            assignedTo
        } = req.body;
const ticket = await Ticket.create({
    title,
    description,
    category,
    priority,
    createdBy: req.user.email
});
        res.status(201).json({
            success: true,
            message: "Ticket Created Successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL TICKETS
exports.getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find();

        res.status(200).json({
            success: true,
            tickets
        });

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};


// GET SINGLE TICKET
exports.getTicketById = async (req,res)=>{
    try{

        const ticket = await Ticket.findById(req.params.id);

        if(!ticket){
            return res.status(404).json({
                success:false,
                message:"Ticket not found"
            });
        }

        res.status(200).json({
            success:true,
            ticket
        });


    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};


// UPDATE TICKET
exports.updateTicket = async(req,res)=>{
    try{

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );


        if(!ticket){
            return res.status(404).json({
                success:false,
                message:"Ticket not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Ticket Updated Successfully",
            ticket
        });


    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};


// DELETE TICKET
exports.deleteTicket = async(req,res)=>{
    try{

        const ticket = await Ticket.findByIdAndDelete(
            req.params.id
        );


        if(!ticket){
            return res.status(404).json({
                success:false,
                message:"Ticket not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Ticket Deleted Successfully"
        });


    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};