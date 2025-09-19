const crypto = require('crypto');
function generateRandomString(length) {
    return crypto.randomBytes(length)
    .toString('base64') // Convert to base64 string
    .replace(/[^a-zA-Z0-9]/g, '') // Remove non-alphanumeric characters
    .substring(0, length) // Trim to desired length
    .toUpperCase();
}
function generateCode(length) {
    const randomString = generateRandomString(length);
    console.log("Generated Code:", randomString);
    return randomString;
}

exports.generateCode = generateCode;