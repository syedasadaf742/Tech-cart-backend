const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");
const User = require("./models/user");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function resetPassword() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/techcart");

    rl.question("Enter your registered email: ", async (email) => {
      rl.question("Enter your new password: ", async (newPassword) => {
        const user = await User.findOne({ email: email.trim() });

        if (!user) {
          console.log("User not found!");
        } else {
          const hashedPassword = await bcrypt.hash(newPassword, 10);

          user.password = hashedPassword;
          await user.save();

          console.log("Password updated successfully!");
        }

        await mongoose.disconnect();
        rl.close();
      });
    });
  } catch (error) {
    console.log("Error:", error.message);
    rl.close();
  }
}

resetPassword();
