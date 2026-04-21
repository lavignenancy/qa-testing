
function greet(name) {
return name || "Guest";
}
function toggle(value) {
return !value;
}
function addItem(arr, item) {
arr.push(item);
return arr;
}
function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
function isValidPassword(password) {
return password.length >= 6;
}
function containsWord(sentence, word) {
return sentence.includes(word);
}
module.exports={
greet,
toggle,
addItem,
removeItem,
isValidPassword,
containsWord
};