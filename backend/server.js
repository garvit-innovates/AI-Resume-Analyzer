require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

connectDB();

const port = Number(process.env.PORT || 5000);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
