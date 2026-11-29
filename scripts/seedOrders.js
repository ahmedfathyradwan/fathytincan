/**
 * Seed the 'orders' collection with 3 sample records.
 * Run with:  npm run mongo:seed
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env.local') });
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error('❌ MONGO_URI (or MONGODB_URI) is not set in .env.local');
  process.exit(1);
}

const OrderSchema = new mongoose.Schema(
  {
    companyName: String,
    quantity:    Number,
    sizeValue:   Number,
    sizeLabel:   String,
    canName:     String,
    status:      String,
    createdAt:   String,
  },
  { versionKey: false }
);
const Order = mongoose.model('FathyCanOrder', OrderSchema, 'orders');

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();

const SAMPLE_ORDERS = [
  {
    companyName: 'PMP',
    quantity: 50,
    sizeValue: 0.5,
    sizeLabel: 'نص',
    canName: 'عبوة دهانات نصف لتر',
    status: 'جاهز للتشغيل',
    createdAt: daysAgo(2),
  },
  {
    companyName: 'إيجيكوت',
    quantity: 120,
    sizeValue: 0.75,
    sizeLabel: 'لتر',
    canName: 'عبوة زيت لتر',
    status: 'تحت الطباعة',
    createdAt: daysAgo(1),
  },
  {
    companyName: 'جولدن كلر',
    quantity: 30,
    sizeValue: 1,
    sizeLabel: 'كيلو',
    canName: 'عبوة كيلو دبل',
    status: 'غير متاح',
    createdAt: daysAgo(0),
  },
];

async function seed() {
  console.log('🔌 Connecting to MongoDB...');
  await mongoose.connect(MONGO_URI, { dbName: 'fathy-can' });
  console.log('✅ Connected. Database:', mongoose.connection.name);

  let inserted = 0;
  let skipped = 0;

  for (const sample of SAMPLE_ORDERS) {
    const exists = await Order.findOne({
      companyName: sample.companyName,
      canName: sample.canName,
    });
    if (exists) {
      skipped++;
      continue;
    }
    await Order.create(sample);
    inserted++;
  }

  const total = await Order.countDocuments();
  console.log(`✅ Seed complete! Inserted: ${inserted} | Skipped (already exists): ${skipped}`);
  console.log(`📦 Total orders in collection: ${total}`);

  await mongoose.disconnect();
  console.log('🔌 Disconnected.');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});