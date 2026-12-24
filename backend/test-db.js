import"dotenv/config";
import mongoose from"mongoose";

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ BADHAI HO! Database connect ho gaya!");
    process.exit(0);
  })
  .catch((err) => {
    console.log("❌ Connect nahi hua, error ye hai:");
    console.log(err.message);
    process.exit(1);
  });