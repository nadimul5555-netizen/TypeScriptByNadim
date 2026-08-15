const smartPhone = {
    name : 'Itel',
    type: "SmartPhone",
    price: 999,
    color: "black"
}
const {name:objName,...restObj}=smartPhone
console.log(objName)
console.log(restObj)


let firstNum:number[] =[ 23,45,56,67,78];
let secondNum :number[]=[ 34,45,56,67,78,23]
let firstName:string[] = [ "Nadim","abir","Sabbir"];
const allNumber:number[] = [...firstNum,...secondNum]
console.log(allNumber)
