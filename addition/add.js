function addition(){
    let a =  parseInt(document.getElementById("n1").value);
    let b =  parseInt(document.getElementById("n2").value);
    
    let c = a+b ;

 document.getElementById("res").innerHTML = "Addition of two numbers:- " + c ;
    
}
function subtraction(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a-b;
    document.getElementById("res").innerHTML ="subtraction of two numbers:- "+ c ;
}
function multiplication(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);
    let c =a*b;
    document.getElementById("res").innerHTML ="multiplication of two numbers:-" + c;
}
function division(){
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);
    let c = a/b;
    document.getElementById("res").innerHTML = "division of two numbers:-" +c;
}