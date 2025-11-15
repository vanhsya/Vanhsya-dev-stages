const mongoose = require('mongoose');

const immigrationCaseSchema = new mongoose.Schema({
  caseNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  caseType: {
    type: String,
    required: true,
    enum: [
      'skilled_worker',
      'family_sponsorship',
      'business_visa',
      'student_visa',
      'tourist_visa',
      'work_permit',
      'permanent_residence',
      'citizenship',
      'refugee_claim'
    ]
  },
  targetCountry: {
    type: String,
    required: true,
    enum: ['canada', 'australia', 'usa', 'uk', 'germany', 'new_zealand', 'other']
  },
  status: {
    type: String,
    enum: [
      'initial_consultation',
      'document_collection',
      'application_preparation',
      'application_submitted',
      'under_review',
      'additional_documents_required',
      'interview_scheduled',
      'decision_pending',
      'approved',
      'rejected',
      'withdrawn',
      'closed'
    ],
    default: 'initial_consultation'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  applicationDetails: {
    program: String,
    stream: String,
    category: String,
    expectedProcessingTime: String,
    applicationFee: Number,
    serviceFee: Number,
    totalFee: Number
  },
  timeline: {
    consultationDate: Date,
    documentDeadline: Date,
    submissionDate: Date,
    expectedDecisionDate: Date,
    actualDecisionDate: Date
  },
  documents: [{
    name: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['passport', 'birth_certificate', 'education', 'work_experience', 'language_test', 'medical', 'police_clearance', 'financial', 'other']
    },
    status: {
      type: String,
      enum: ['required', 'submitted', 'verified', 'rejected'],
      default: 'required'
    },
    fileUrl: String,
    uploadedAt: Date,
    verifiedAt: Date,
    notes: String
  }],
  communications: [{
    type: {
      type: String,
      enum: ['email', 'phone', 'meeting', 'document', 'system'],
      required: true
    },
    direction: {
      type: String,
      enum: ['inbound', 'outbound'],
      required: true
    },
    subject: String,
    content: String,
    attachments: [String],
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    to: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    timestamp: {
      type: Date,
      default: Date.now
    },
    isRead: {
      type: Boolean,
      default: false
    }
  }],
  payments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment'
  }],
  notes: [{
    content: {
      type: String,
      required: true
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    isPrivate: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  eligibilityScore: {
    overall: Number,
    factors: {
      age: Number,
      education: Number,
      language: Number,
      workExperience: Number,
      jobOffer: Number,
      adaptability: Number
    },
    lastCalculated: Date
  },
  metadata: {
    source: {
      type: String,
      enum: ['website', 'referral', 'social_media', 'advertisement', 'walk_in'],
      default: 'website'
    },
    referralCode: String,
    campaignId: String,
    tags: [String]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
immigrationCaseSchema.index({ caseNumber: 1 });
immigrationCaseSchema.index({ client: 1 });
immigrationCaseSchema.index({ agent: 1 });
immigrationCaseSchema.index({ status: 1 });
immigrationCaseSchema.index({ caseType: 1 });
immigrationCaseSchema.index({ targetCountry: 1 });
immigrationCaseSchema.index({ createdAt: -1 });
immigrationCaseSchema.index({ 'timeline.submissionDate': 1 });

// Virtual for case age in days
immigrationCaseSchema.virtual('caseAge').get(function() {
  return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

// Virtual for document completion percentage
immigrationCaseSchema.virtual('documentProgress').get(function() {
  if (!this.documents || this.documents.length === 0) return 0;
  const completed = this.documents.filter(doc => doc.status === 'verified').length;
  return Math.round((completed / this.documents.length) * 100);
});

// Pre-save middleware to generate case number
immigrationCaseSchema.pre('save', async function(next) {
  if (!this.caseNumber) {
    const year = new Date().getFullYear();
    const count = await this.constructor.countDocuments({
      createdAt: {
        $gte: new Date(year, 0, 1),
        $lt: new Date(year + 1, 0, 1)
      }
    });
    this.caseNumber = `VAN${year}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

// Method to add communication
immigrationCaseSchema.methods.addCommunication = function(communicationData) {
  this.communications.push(communicationData);
  return this.save();
};

// Method to update status
immigrationCaseSchema.methods.updateStatus = function(newStatus, note) {
  this.status = newStatus;
  if (note) {
    this.notes.push({
      content: `Status updated to: ${newStatus}. ${note}`,
      author: this.agent,
      isPrivate: true
    });
  }
  return this.save();
};

module.exports = mongoose.model('ImmigrationCase', immigrationCaseSchema);