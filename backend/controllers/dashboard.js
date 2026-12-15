const { load } = require('cheerio');
const Product = require('../models/Product');
const { isValidUrl } = require('../utils/isValidUrl');
const { getAsin } = require('../utils/getAsin');

const userAgents = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
    "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.7 Mobile/15E148 Safari/604.1"
]

const dashboard = async (req, res) => {
    try {
        const products = await Product.findAll({
            attributes: ['name', 'url', 'originalPrice', 'currentPrice'],
            where: {
                userId: req.user.id
            }
        });
        return res.status(200).json(JSON.stringify(products));
    } catch (err) {
        console.error('Error in dashboard', err);
        return res.status(500).json({ 'message': 'An unexpected error occurred.' });
    }
};

const track = async (req, res) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({ 'message': 'URL cannot be empty.' });
        }

        if (!isValidUrl(url)) {
            return res.status(400).json({ 'message': 'Please enter a valid amazon product URL.' });
        }

        // amazon may sometimes block you, consider using official amazon API with batch processing and rate limiting
        const amznUrlRes = await fetch(url, {
            headers: {
                'User-Agent': userAgents[Math.floor(Math.random() * userAgents.length)]
            }
        });
        if (!amznUrlRes.ok) {
            return res.status(400).json({ 'message': 'Cannot track the following product right now.' });
        }
        
        const html = await amznUrlRes.text();
        const $ = load(html);

        const price = parseInt($('.a-price-whole').first().text().trim().replace(/\D/g, ""));
        const name = $('title').text().trim();
        const asin = getAsin(amznUrlRes.url);

        if (await Product.findOne({ where: { userId: req.user.id, asin: asin } })) {
            return res.status(400).json({ 'message': 'You are already tracking this product.' });
        }

        await Product.create({
            name: name,
            url: amznUrlRes.url,
            originalPrice: price,
            currentPrice: price,
            userId: req.user.id,
            asin: asin
        });

        return res.status(200).json({ 'message': 'Product successfully added for price tracking.' });
    } catch (err) {
        console.error('Error in track.js:', err);
        return res.status(500).json({ 'message': 'An unexpected error occurred.' });
    }
};

module.exports = { dashboard, track };