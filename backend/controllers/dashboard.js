const { CheerioCrawler } = require('crawlee');
const Product = require('../models/Product');
// const PriceHistory = require('../models/PriceHistory');

const isValidUrl = (inputUrl) => {
    try {
        const url = new URL(inputUrl);

        return (url.hostname === 'amazon.in' || url.hostname === 'amazon.com' || url.hostname === 'amzn.in' || url.hostname === 'amzn.com');
    } catch (err) {
        return false;
    }
};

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

        if (url.length > 255) {
            return res.status(400).json({ 'message': 'URL too large.' });
        }

        if (!isValidUrl(url)) {
            return res.status(400).json({ 'message': 'Please enter a valid amazon product URL.' });
        }

        if ((await fetch(url)).status !== 200) {
            return res.status(400).json({ 'message': 'Product does not exist or URL has been expired.' });
        }

        // avoid getting blocked by captcha or anti-bot, add user-agents
        const crawler = new CheerioCrawler({
            async requestHandler({ request, $ }) {
                const productName = $('title').text();
                let originalPrice = $('.a-price-whole').text().replace(/\D/g, "");

                // avoid letting the same user create multiple tracking instances for the same product
                await Product.create({
                    name: productName,
                    url: url,
                    originalPrice: parseInt(originalPrice),
                    userId: req.user.id
                });
            }
        });

        await crawler.run([url]);
        return res.status(200).json({ 'message': 'Product successfully added for price tracking.' });
    } catch (err) {
        console.error('Error in track.js:', err);
        return res.status(500).json({ 'message': 'An unexpected error occurred.' });
    }
};

module.exports = { dashboard, track };