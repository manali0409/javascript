function sortNums() {
  let arr = document.getElementById("nums").value.split(",").map(Number);
  
  if (document.getElementById("order").value === "asc") arr.sort((a,b)=>a-b);
  else arr.sort((a,b)=>b-a);

  document.getElementById("res").innerHTML = "Sorted numbers: " + arr.join(", ");
}