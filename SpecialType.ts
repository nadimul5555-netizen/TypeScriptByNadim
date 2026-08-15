let calculateTax=(ammunt:number | string , persent:number)=>{
    if(typeof ammunt === 'string'){
        ammunt = parseFloat(ammunt);
    }
 return (ammunt/100*persent)
}
console.log(calculateTax('300',15))

// null type   
 const myfuture :string |null= null;

let myFuture:number|undefined;


let myfunc=(num1:number,num2:number):{total?:number}=>{
    const total = num1+num2;
    return {total:total}
}
console.log(myfunc(23,34))