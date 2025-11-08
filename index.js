const axios = require("axios");
const express = require("express");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const WEBHOOK_URL = "https://webhook.site/10efada7-4acf-4744-a922-98ec4547fe28"; 
const API_URL = "https://test.icorp.uz/interview.php";

let part1 = "";
let part2 = "";

// 1. POST - birinchi qismni olish
async function getFirstPart() {
  try {
    const response = await axios.post(API_URL, {
      msg: "Salom",
      url: WEBHOOK_URL
    });

    part1 = response.data.part1;
    console.log("Birinchi qism (part1) olindi:", part1);
  } catch (err) {
    console.error("POST xato:", err.message);
  }
}

// 2. ikkinchi qismni olish
async function getSecondPart() {
    const token = "10efada7-4acf-4744-a922-98ec4547fe28"; // webhook URLim oxiri
    const apiUrl = `https://webhook.site/token/${token}/requests?sorting=newest`;

    try {
        const res = await axios.get(apiUrl);
        const requests = await res.data;

        if (!requests || requests.length === 0) {
            console.log("Ikkinchi qism kelmadi");
            return;
        }

        const latest = requests.data[0];
        const body = JSON.parse(latest.content);
        part2 = body.part2;


        console.log("Ikkinchi qism:", part2);

    } catch (err) {
        console.error("Xatolik:", err);
    }
}

// 3. GET request with ?code=
async function lastResponse () {
  try {
    const fullCode = part1 + part2;
    console.log('birlashgan kod',fullCode)

    const getRes = await axios.get(`https://test.icorp.uz/interview.php?code=${fullCode}` );

    // 4. final message
    console.log("Final message:", getRes.data);
    console.log("Code",fullCode)

  } catch (err) {
    console.error("Error:", err.message);
  }
};

// 5.running
(async () => {
  await getFirstPart();
  await getSecondPart();
  await lastResponse();
})();




