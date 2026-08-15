"use strict";
const smartPhone = {
    name: 'Itel',
    type: "SmartPhone",
    price: 999,
    color: "black"
};
const { name: objName, ...restObj } = smartPhone;
console.log(objName);
console.log(restObj);
