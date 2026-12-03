const mongoose = require("mongoose");
const User = require("./models/user");

const email = "syedasadaf742@gmail.com";

async function makeAdmin() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/techcart");

    const user = await User.findOne({ email });

    if (!user) {
      console.log("User not found!");
      return;
    }

    user.role = "admin";
    await user.save();

    console.log("Success! User is now an admin:", user.email);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
