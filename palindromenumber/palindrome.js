function checkpalindrome(){
    let p = document.getElementById("p1").value;
    let reverse = p.split("").reverse("").join("");
    if(p == reverse){
        document.getElementById("result").innerHTML ="it is palindrome";
    }
    else{
        document.getElementById("result").innerHTML = "it is not palindrome";
    }
}