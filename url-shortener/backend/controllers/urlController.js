const Url = require('../models/Url');
const shortid = require('shortid');
const { URL } = require('url');

const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
};

exports.shortenUrl = async (req, res) => {
  const { longUrl } = req.body;
  const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;

  if (!isValidUrl(longUrl)) {
    return res.status(400).json({ message: 'Invalid URL' });
  }

  try {
    let url = await Url.findOne({ originalUrl: longUrl });

    if (url) {
      return res.json({ shortUrl: `${baseUrl}/${url.shortCode}` });
    } else {
      const shortCode = shortid.generate();
      url = new Url({
        originalUrl: longUrl,
        shortCode,
      });

      await url.save();

      res.json({ shortUrl: `${baseUrl}/${url.shortCode}` });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.redirectToOriginalUrl = async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });

    if (url) {
      url.clicks++;
      await url.save();
      return res.redirect(url.originalUrl);
    } else {
      return res.status(404).json({ message: 'No URL found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
