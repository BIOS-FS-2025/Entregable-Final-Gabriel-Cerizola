import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import User from "./models/User.js";

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const rehash = async () => {
  const users = await User.find({});
  for (const user of users) {
    if (!user.password.startsWith("$2b$")) { // si no está hasheada
      const hash = await bcrypt.hash(user.password, 10);
      user.password = hash;
      await user.save();
      console.log(`Usuario ${user.email} re-hasheado`);
    }
  }
  mongoose.disconnect();
};

rehash();
