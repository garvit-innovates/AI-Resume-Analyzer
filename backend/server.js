require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
const { validateEmailConfig } = require("./src/shared/services/email.service");

connectDB();

try {
  const emailConfig = validateEmailConfig();
  console.log(`Email provider configured: ${emailConfig.provider}`);
} catch (error) {
  console.error(`Email configuration error: ${error.message}`);
  process.exit(1);
}

const port = Number(process.env.PORT || 5000);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
