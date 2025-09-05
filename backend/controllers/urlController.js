const URL = require("../models/url");
const shortid = require("shortid");

const generateShortURL = async (req, res) => {
  try {
    let { url } = req.body;

    // Add protocol if missing
    if (!/^https?:\/\//i.test(url)) {
      url = `https://${url}`;
    }

    // Generate short ID
    const shortId = shortid.generate();

    // Create URL record
    await URL.create({
      shortId,
      redirectURL: url,
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      shortId,
      shortUrl: `${req.protocol}://${req.get("host")}/api/url/${shortId}`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error generating short URL",
      error: error.message,
    });
  }
};

const redirectToURL = async (req, res) => {
  try {
    const { id } = req.params;

    const url = await URL.findOneAndUpdate(
      { shortId: id },
      {
        $push: {
          visitHistory: { timestamp: Date.now() },
        },
      }
    );

    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    res.redirect(url.redirectURL);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error redirecting to URL",
      error: error.message,
    });
  }
};

const getAnalytics = async (req, res) => {
  try {
    const { id } = req.params;

    const url = await URL.findOne({ shortId: id });
    if (!url) {
      return res.status(404).json({
        success: false,
        message: "URL not found",
      });
    }

    res.json({
      success: true,
      clicks: url.visitHistory.length,
      analytics: url.visitHistory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching analytics",
      error: error.message,
    });
  }
};

const getURLs = async (req, res) => {
  try {
    let urls;

    if (req.user.role === "admin") {
      urls = await URL.find({}).populate("createdBy", "name email");
    } else {
      urls = await URL.find({ createdBy: req.user.id }).populate(
        "createdBy",
        "name email"
      );
    }

    res.json({
      success: true,
      count: urls.length,
      urls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching URLs",
      error: error.message,
    });
  }
};

module.exports = {
  generateShortURL,
  redirectToURL,
  getAnalytics,
  getURLs,
};
