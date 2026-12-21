const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    fullName: { type: String, default: "Your Name" },
    headline: { type: String, default: "MERN Stack Developer" },
    bio: { type: String, default: "" },
    photoUrl: { type: String, default: "" },
    photoPublicId: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    resumePublicId: { type: String, default: "" },
    phone: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    whatsappMessage: {
      type: String,
      default: "Hi, I reviewed your portfolio and would like to connect.",
    },
    socialLinks: {
      youtube: { type: String, default: "" },
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" },
      telegram: { type: String, default: "" },
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Profile", profileSchema);
