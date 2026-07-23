//Firebase setup
const { setGlobalOptions } = require("firebase-functions");
const { defineSecret } = require("firebase-functions/params");
const { onRequest } = require("firebase-functions/https");
const logger = require("firebase-functions/logger");
setGlobalOptions({ maxInstances: 3 });

const SITE_SECRET = defineSecret("RECAPTCHA_SITE_SECRET");
const PORT = process.env.PORT || 3000;

//TODO: pack frontend in so urls match

//Express setup
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const url = require("url");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
app.post("/api/contact", async (req, res, next) => {
  const { captchaValue } = req.body;
  logger.debug(`Received contact form request. Verifying recaptcha...`);
  const { data } = await axios.post(
    `https://www.google.com/recaptcha/api/siteverify?secret=${SITE_SECRET.value()}&response=${captchaValue}`,
  );
  if (data && data.success) {
    logger.debug(
      `Recpatcha request was successful! Returning thank you message.`,
    );
    //TODO: save data to database and send email
    res.status(200);
    res.json({
      ok: true,
      message:
        "Thank you for your message. I will be in touch via email as soon as possible.",
    });
  } else {
    logger.error(`Recaptcha failed; ${JSON.stringify(data)}`);
    res.status(400);
    res.json({
      ok: false,
      message: "ReCAPTCHA failed verification. Please try again.",
      error: data,
    });
  }
});
app.get("/", (req, res, next) => {
  res.redirect("https://brettosburn.com");
  // res.send("OK");
});

exports.app = onRequest(app);
