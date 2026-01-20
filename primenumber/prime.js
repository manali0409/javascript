function checkprime(){
    let x = parseInt(document.getElementById("m1").value);
    let flag =true;
    for(let i=2; i<x; i++){
        if(x % i == 0){
            flag = false;
        }
    }
    if(flag == true){
        document.getElementById("main").innerHTML = "it is a prime";
    }
    else{
        document.getElementById("main").innerHTML = "it is not prime";
    }
}