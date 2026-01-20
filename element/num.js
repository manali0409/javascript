let array=[];
function check(){
   let number = parseInt(document.getElementById("m1").value);

   array.push(number);
   document.getElementById("result").innerHTML = "array" + array;

   let max = Math.max(...array)
   document.getElementById("result1").innerHTML = "maximum value" + max;

   let min = Math.min(...array)
   document.getElementById("result2").innerHTML = "minimum value" + min;

   

}