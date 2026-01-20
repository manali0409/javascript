let array=[];
 
function calculate(){
    let number = parseInt(document.getElementById("m1").value);
    array.push(number);

    document.getElementById("res3").innerHTML=array;

    // let sum = array.reduce((a,b) => a + b)
    // document.getElementById("res").innerHTML = "sum of array" +array;

    let sum=-0;
    for(let i=0; i<array.length;i++){
        sum= sum+array[i];
    }
    document.getElementById("res").innerHTML = "sum of array" +sum;

    let avg = sum/array.length;
    document.getElementById("res2").innerHTML = "avg of array " + avg;

}