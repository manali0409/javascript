const a = [11,22,33,44,55]
const b = [33,66,77,44,99]

function Intersection(){
     
    let inter = a.filter((x) => b.includes(x));
    document.getElementById("result").innerHTML = "common number" + inter;
}