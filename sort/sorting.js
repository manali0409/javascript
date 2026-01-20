const array=[];
function sorting(){
    let x = document.getElementById("num").value;
    array.push(x);

    let asc = array.sort((a,b) => a-b)
    document.getElementById("result1").innerHTML = "ascending order" +asc;

    let des = array.sort((a,b) => b-a)
    document.getElementById("result2").innerHTML = "descending order" + des;

}