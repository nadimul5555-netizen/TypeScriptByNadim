"use strict";
let userNameYears = (name, age) => {
    if (typeof age === "string") {
        age = parseFloat(age);
    }
    return `${name} is ${age} years old.`;
};
console.log(userNameYears("Nadimul", "21"));
