import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  rollNumber: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    sparse: true,
    default: undefined
  },
  batchId: {
    type: String,
    default: ''
  },
  courseName: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Completed', 'Dropped'],
    default: 'Active'
  },
  isConfidentialFee: {
    type: Boolean,
    default: false
  },
  dob: { type: String, default: '' },
  admissionDate: { type: String, default: () => new Date().toISOString().split('T')[0] },
  phoneNumber: { type: String, default: '' },
  fatherName: { type: String, default: '' },
  motherName: { type: String, default: '' },
  parentsPhone: { type: String, default: '' },
  address: { type: String, default: '' },
  qualification: { type: String, default: '' },
  profileImage: { type: String, default: null },
  idPhoto: { type: String, default: null },
  sslcPhoto: { type: String, default: null },
  payments: [{
    amount: { type: Number, required: true },
    date: { type: String, default: '' },
    paymentMethod: { type: String, default: 'Cash' },
    upiScreenshot: { type: String, default: null },
    receiptNumber: { type: String, default: '' },
    invoiceId: { type: mongoose.Schema.Types.Mixed, ref: 'Invoice', default: null }
  }]
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
export default Student;
