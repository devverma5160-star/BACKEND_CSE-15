function isPalindrome(text) {
    const value = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    return value === [...value].reverse().join("");
}
module.exports = { isPalindrome };
