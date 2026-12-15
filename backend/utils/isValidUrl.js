module.exports = (inputUrl) => {
    try {
        const url = new URL(inputUrl);

        return (url.hostname === 'amazon.in' || url.hostname === 'amazon.com' || url.hostname === 'amzn.in' || url.hostname === 'amzn.com');
    } catch (err) {
        return false;
    }
};