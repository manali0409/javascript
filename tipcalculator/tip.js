function TIP(){
     
    let amount = parseInt(document.getElementById("am").value);
    let tip = parseInt(document.getElementById("ti").value);

    let cal = amount * (tip/100);

    let gst = amount * (18/100);

    let total =  amount + cal + gst;

    document.getElementById("amount").innerHTML = "amount:- "+ amount;
    document.getElementById("tip").innerHTML = "tip:-" + cal;
    document.getElementById("gst").innerHTML =  "gst:-" +gst;
    document.getElementById("total").innerHTML = "total:-" + total;

}
