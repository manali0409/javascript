
function openform() {
  document.getElementById("formSection").style.display ="block";
}

function closeform() {
  document.getElementById("formSection").style.display="none";
}

function DisplayData(){
    let name=document.getElementById('name').value;
    let task=document.getElementById('task').value;
    let priority=document.getElementById('priority').value;
    let date=document.getElementById('duedate').value;

    let data=JSON.parse(sessionStorage.getItem('items'));

    if(data===null)
    {
        data=[];
    }

    data.push({
        name:name,
        task:task,
        priority:priority,
        date:date
    })

    sessionStorage.setItem("items",JSON.stringify(data));

    let tbody=document.getElementById('tbody');

    while(tbody.firstChild)
    {
        tbody.removeChild(tbody.firstChild);
    }

    data.forEach(x => {
        let row=document.createElement("tr");

        let r1=document.createElement('td');
        let r2=document.createElement('td');
        let r3=document.createElement('td');
        let r4=document.createElement('td');

        r1.innerHTML=x.name;
        r2.innerHTML=x.task;
        r3.innerHTML=x.priority;
        r4.innerHTML=x.date;

        row.appendChild(r1);
        row.appendChild(r2);
        row.appendChild(r3);
        row.appendChild(r4);

        tbody.appendChild(row);

        closeform();
    });
}
function ClearAll(){
    document.getElementById('name').value="";
    document.getElementById('task').value="";
    document.getElementById('priority').value="";
    document.getElementById('duedate').value="";
}