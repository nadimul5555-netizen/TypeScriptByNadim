const marks:number[] =[23,34,45,56,67,87,89,9];

const doubles :number[]=marks.map(mark=> mark * 2);
console.log(doubles)
const [first,second,third] =marks
console.log(first,second,third)

const nadimObj ={
    name: "Nadimul",
    age: 21,
    isMarrid:false,
}

const {name:nadimName, age:nadimAge}=nadimObj