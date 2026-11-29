/**
 * Test MongoDB connection.
 * Run with:  node scripts/initMongo.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env.local') });
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error('❌ MONGO_URI (or MONGODB_URI) is not set in .env.local');
  process.exit(1);
}

async function testConnection() {
  try {
    console.log('🔌 Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGO_URI, { dbName: 'fathy-can' });
    console.log('✅ Successfully connected to MongoDB!');
    console.log('   Host:', mongoose.connection.host);
    console.log('   Database:', mongoose.connection.name);
    await mongoose.disconnect();
    console.log('🔌 Disconnected. Connection test passed ✓');
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  }
}

testConnection();
