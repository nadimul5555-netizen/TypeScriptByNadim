let cricketTeam:string[] = ["Nadimul","Sabbir","Injamamul"]
cricketTeam.push("Imamul")
console.log(cricketTeam)
let teamRuns:number[] = [345,567,67,243,36];
teamRuns.push(456)
console.log(teamRuns)

let FamasBooks: {name: string,
    price: number,
    pages:number,
    author:"Gregor Johan Mendel",
    isHelpfull?:boolean,}
     = {
    name: "Physics",
    price: 450,
    pages: 200,
    author: 'Gregor Johan Mendel',
    // isHelpfull:true,
}

FamasBooks.author = "Gregor Johan Mendel";
FamasBooks.isHelpfull=false;
console.log(FamasBooks)

