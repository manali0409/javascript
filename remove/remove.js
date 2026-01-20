const array1=[];
    function check(){
        let x = document.getElementById("h1").value;
        array1.push(x);

        let remove = [... new Set(array1)]
        document.getElementById("result").innerHTML = "remove " +remove;

    }
