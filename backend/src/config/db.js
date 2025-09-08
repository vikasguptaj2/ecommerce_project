import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb+srv://vikasguptaj22019_db_user:Mern%402025_Vikas_Gupta@cluster0.ikzgn1w.mongodb.net/ecommerce';
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error', err);
    process.exit(1);
  }
};

export default connectDB;
