const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  paymentId: {
    type: String,
    required: true,
    unique: true
  },
  stripePaymentIntentId: String,
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  case: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ImmigrationCase'
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    required: true,
    default: 'USD',
    uppercase: true
  },
  status: {
    type: String,
    enum: [
      'pending',
      'processing',
      'succeeded',
      'failed',
      'canceled',
      'refunded',
      'partially_refunded'
    ],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['card', 'bank_transfer', 'paypal', 'crypto', 'cash', 'check'],
    default: 'card'
  },
  description: {
    type: String,
    required: true
  },
  metadata: {
    serviceType: String,
    invoiceNumber: String,
    taxAmount: Number,
    discountAmount: Number,
    processingFee: Number
  },
  billingDetails: {
    name: String,
    email: String,
    phone: String,
    address: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      postal_code: String,
      country: String
    }
  },
  refunds: [{
    refundId: String,
    amount: Number,
    reason: String,
    status: String,
    processedAt: Date,
    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  failureReason: String,
  receiptUrl: String,
  invoiceUrl: String,
  processedAt: Date,
  dueDate: Date
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
paymentSchema.index({ paymentId: 1 });
paymentSchema.index({ client: 1 });
paymentSchema.index({ case: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ createdAt: -1 });
paymentSchema.index({ stripePaymentIntentId: 1 });

// Virtual for net amount after refunds
paymentSchema.virtual('netAmount').get(function() {
  const totalRefunded = this.refunds.reduce((sum, refund) => {
    return refund.status === 'succeeded' ? sum + refund.amount : sum;
  }, 0);
  return this.amount - totalRefunded;
});

// Virtual for payment age
paymentSchema.virtual('paymentAge').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Pre-save middleware to generate payment ID
paymentSchema.pre('save', async function(next) {
  if (!this.paymentId) {
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const count = await this.constructor.countDocuments({
      createdAt: {
        $gte: new Date(year, new Date().getMonth(), 1),
        $lt: new Date(year, new Date().getMonth() + 1, 1)
      }
    });
    this.paymentId = `PAY${year}${month}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

// Method to process refund
paymentSchema.methods.processRefund = function(refundData) {
  this.refunds.push(refundData);
  
  const totalRefunded = this.refunds.reduce((sum, refund) => {
    return refund.status === 'succeeded' ? sum + refund.amount : sum;
  }, 0);
  
  if (totalRefunded >= this.amount) {
    this.status = 'refunded';
  } else if (totalRefunded > 0) {
    this.status = 'partially_refunded';
  }
  
  return this.save();
};

module.exports = mongoose.model('Payment', paymentSchema);