module.exports = (url) => {
    let temp = url.split('/');
    temp = temp[temp.length - 1];
    temp = temp.split('?');
    return temp[0];
};