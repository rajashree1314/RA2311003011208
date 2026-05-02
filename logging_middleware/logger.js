const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJybTAxNzFAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjQ1MCwiaWF0IjoxNzc3NzAxNTUwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMjBlM2I3ZWItNzhmZi00OTU5LWJiZjktMzVkNDc4ZDE2NTBhIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicmFqYXNocmVlIG1vaGFwYXRyYSIsInN1YiI6IjUyNTI2MjIyLWUxODgtNDJmMi05YWVmLWMwODE1NjVmOTQyZSJ9LCJlbWFpbCI6InJtMDE3MUBzcm1pc3QuZWR1LmluIiwibmFtZSI6InJhamFzaHJlZSBtb2hhcGF0cmEiLCJyb2xsTm8iOiJyYTIzMTEwMDMwMTEyMDgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiI1MjUyNjIyMi1lMTg4LTQyZjItOWFlZi1jMDgxNTY1Zjk0MmUiLCJjbGllbnRTZWNyZXQiOiJSY3l5V3ZtenpienFoYktiIn0.3nqtbRhrrCW3D8S-P5SIWZr1TXTJ_C2r0SpghLicji8";

async function Log(stack, level, packageName, message) {
  try {
    const response = await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log("Log success:", response.data);
  } catch (error) {
    console.error("Log failed:", error.response?.data || error.message);
  }
}

module.exports = Log;