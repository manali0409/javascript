function FERtoCEL(){
    let FER= document.getElementById("FER").value;
     let CEL = (FER - 32) * 5/9;  
    document.getElementById("CEL").value = CEL;
}

function CELtoFER(){
    let CEL = document.getElementById("CEL").value;
    let FER = (CEL * 9/5) + 32;
    document.getElementById("FER").value = FER;
}


