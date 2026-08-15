"use strict";
let calculateTax = (ammunt, persent) => {
    return (ammunt / 100 * persent);
};
console.log(calculateTax(300, 15));
