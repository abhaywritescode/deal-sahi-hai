module.exports = (inputUrl) => {
    try {
        const url = new URL(inputUrl);

        const host = url.hostname.replace(/^(www|m)\./, '');
        return new Set(['amazon.in', 'amazon.com', 'amzn.in', 'amzn.com', 'amzn.to']).has(host);
    } catch (err) {
        return false;
    }
};