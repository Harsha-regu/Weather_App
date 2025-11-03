import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public")); 
app.use(bodyParser.json()); 
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { weather: null, fahrenheit: null });
});

app.post("/weather", async (req, res) => {
  try {
    const country = req.body.country;
    if (!country) {
      return res.status(400).json({ error: "No country provided" });
    }

    const result = await axios.get(
      `https://api.weatherapi.com/v1/current.json?key=37a29c22d2c644d1a7265733252004&q=${country}`
    );

    res.json({
      temp_c: result.data.current.temp_c,
      temp_f: result.data.current.temp_f,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
