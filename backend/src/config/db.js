const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/renewcred_cms';
  
  try {
    await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 2000
    });
    isConnected = true;
    console.log(`[MongoDB] Connected to local MongoDB server: ${connStr}`);
  } catch (error) {
    console.log(`[MongoDB Notice] Local MongoDB server not detected. Switching to In-Memory Engine.`);
    isConnected = false;
  }
};

const getIsConnected = () => isConnected;

module.exports = connectDB;
module.exports.getIsConnected = getIsConnected;
