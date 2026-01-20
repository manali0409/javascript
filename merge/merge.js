let a = [8,5,3,1,6];
let b = [5,7,3,4,1];

function merge(){
    let merger = a.concat(b);
    document.getElementById('result').innerHTML ="merge array "+ merger ;

    let sort= merger.sort((a,b) => a-b)
    document.getElementById('result1').innerHTML ="sort array "+ sort ;

}

