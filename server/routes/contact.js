import express from "express";

import {
    createContact,
    getContacts,
} from "../controllers/contactController.js";

const router = express.Router();

/*
    POST /api/contact
    Save a contact message
*/
router.post("/", createContact);

/*
    GET /api/contact
    Get all contact messages
*/
router.get("/", getContacts);

export default router;