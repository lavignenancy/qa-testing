const {
    greet,
    toggle,
    addItem,
    removeItem,
    isValidPassword,
     containsWord
} = require('./func.js');

test('returns Guest when name is empty', () => {
// Arrange
const name = "Nancy";
// Act
const result = greet(name);
// Assert
expect(result).toBe("Nancy");
});

test('toggles boolean value', () => {
// Arrange
const input = "name";
// Act
const result = toggle(input);
// Assert
expect(result).toBe(false);
});

test('adds item to array', () => {
// Arrange
const arr = [4,2,3];
// Act
const result = addItem(arr, 6);
// Assert
expect(result).toEqual([4,2,3,6]);
});

test('removes item from array', () => {
// Arrange
const arr = [3,6,9];
// Act
const result = removeItem(arr, 3);
// Assert
expect(result).toEqual([6,9]);
});

test('returns true for valid password length', () => {
// Arrange
const password = "nancy";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

//test 1
test("returns true for valid password length", () => {
const password = "lavigne";
const result = isValidPassword(password);
expect(result).toBe(true);
})
//test 2
test("returns true for valid password length",()=> {
const  passwordnew2 = "lavigne";

const result = isValidPassword(passwordnew2);
expect(result).toBe(true);
})
//test 3
test("returns true for valid password length", () => {
const passwordnew3= "ora";
const result = isValidPassword(passwordnew3);
expect(result).toBe(false);
})
//test 4
test("returns true for valid password length", () => {
const passwordnew4 = "lavignenancy245";
const result = isValidPassword(passwordnew4);
expect(result).toBe(true);
})
//test 5
test("returns true for valid password length", () => {
const passwordnew5 = "";
const result = isValidPassword(passwordnew5);
expect(result).toBe(false);
})

//test 1
test("returns true if the sentence has that word",()=>{
const sentence = "I am from Kigali";
const result = containsWord(sentence, "Kenya");
expect(result).toBe(false);
})
//test 2
test("returns true if the sentence has that word",()=>{
const sentence1 = "I love rice";
const result = containsWord(sentence1, "rice");
expect(result).toBe(true);
})
//test 3
test("returns true if the sentence has that word",()=>{
const sentence2 = "Please put a lot of effort";
const result = containsWord(sentence2, " ");
expect(result).toBe(true);
})
//test 4
test("returns true if the sentence has that word",()=>{
const sentence = "Is it raining out here?";
const result = containsWord(sentence, "OUT");
expect(result).toBe(false);
})
//test 5
test("returns true if the sentence has that word",()=>{
const sentence = "GOD IS GOOD!";
const result = containsWord(sentence, "god");
expect(result).toBe(false);
})
//test 1
test("returns array with the new item added into it",()=>{
const arr1 =["versace","dior","prada"];
const result = addItem(arr1, "tesla");
expect(result).toEqual(["versace","dior","prada","tesla"]);
})
//test 2
test("returns array with the new item added into it",()=>{
const arr1 =["versace","dior","prada"];
const result = addItem(arr1, 34.5);
expect(result).toEqual(["versace","dior","prada",34.5]);
})
//test 3
test("returns array with the new item added into it",()=>{
const arr1 =["versace","dior","prada"];
const result = addItem(arr1, " ");
expect(result).toEqual(["versace","dior","prada"," "]);
})
//test 4
test("returns array with the new item added into it",()=>{
const arr1 =["versace","dior","prada"];
const result = addItem(arr1,1);
expect(result).toEqual(["versace","dior","prada", 1]);
})
//test 5
test("returns array with the new item added into it",()=>{
const arr1 =["versace","dior","prada"];
const result = addItem(arr1, ["shein", "gucci"]);
expect(result).toEqual(["versace","dior","prada", ["shein", "gucci"]]);
})