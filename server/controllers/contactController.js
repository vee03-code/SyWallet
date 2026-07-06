import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
  console.log("🔥 CREATE CONTACT HIT");
  console.log("BODY:", req.body);

  try {
    const contact = new Contact(req.body);
    await contact.save();

    return res.status(201).json({
      success: true,
      message: "Saved",
      data: contact,
    });
  } catch (err) {
    console.error("❌ ERROR CAUGHT:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: contacts,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};