const sum = (a, b) => {
    return a + b;
};

console.log("sum = ", sum(10, 20));

function greet(name) {
    return `Hello $(name)`;
}

function processUserInput(callback) {
    const name = "RE";
    console.log(callback(name));
}

processUserInput(greet);  // Hello RE

// Hàm trả về một hàm khác
function multiplyBy(x) {
    return function (y) {
        return x * y;
    };
}

const double = multiplyBy(2);

console.log(double(5)); //10

// Callback
function sayHello(name) {
    // name = "RE"
    console.log("Hello " + name);
}

function processUser(callback) {
    // callback <=>
    
}
