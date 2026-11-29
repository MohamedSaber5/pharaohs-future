import mongoose from "mongoose";

// Real estate reservation stages
// طلب حجز → قيد المراجعة → محجوز → جاهز للتعاقد → مكتمل / ملغي / منتهي الصلاحية
const STATUSES = ["طلب حجز", "قيد المراجعة", "محجوز", "جاهز للتعاقد", "مكتمل", "ملغي", "منتهي الصلاحية"];

const reservationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      default: null,
    },
    unit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Unit",
      required: false,
      default: null,
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    unitType: {
      type: String,
      default: "",
    },
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    status: {
      type: String,
      enum: STATUSES,
      default: "طلب حجز",
    },
    // Client contact info (used for guest interest registrations or agent-booked)
    bookedByAgent: { type: Boolean, default: false },
    clientName:    { type: String, default: "" },
    clientPhone:   { type: String, default: "" },

    notes:      { type: String, default: "" },
    agentNotes: { type: String, default: "" },

    // Status history log
    statusHistory: [{
      status:    { type: String, enum: STATUSES },
      changedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      note:      { type: String, default: "" },
      changedAt: { type: Date, default: Date.now },
    }],

    // Auto-expire: 7 days from creation if not progressed past "طلب حجز"
    expiresAt:    { type: Date },
    confirmedAt:  { type: Date },
    cancelledAt:  { type: Date },
    completedAt:  { type: Date },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Set expiry 7 days from creation
reservationSchema.pre("save", function (next) {
  if (this.isNew && !this.expiresAt) {
    this.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  }
  next();
});

export const RESERVATION_STATUSES = STATUSES;
const Reservation = mongoose.model("Reservation", reservationSchema);
export default Reservation;
