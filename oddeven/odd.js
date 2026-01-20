const number=[];
function evenshow(){
    let x = document.getElementById("m11").value;
    number.push(x);

    let even = number.filter((x) => x % 2 == 0);
    let odd = number.filter((x)=> x % 2 !==0);

    document.getElementById("res1").innerHTML = "even number" +even;
    document.getElementById("res2").innerHTML = "odd number" + odd;

}