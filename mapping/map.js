const salaries=[];
function mapping(){
    let x = document.getElementById("m1").value; 
    salaries.push(x);
    let newSalaries = salaries.map((a) => a * 2);
    document.getElementById("result").innerHTML = "salary" + newSalaries;

}