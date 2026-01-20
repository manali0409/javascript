function fibo() {
  let n = document.getElementById("m").value;
  let a = 0, b = 1, seq = [0,1];

  for (let i = 2; i < n; i++) {
    let c = a + b;
    seq.push(c)
    a = b;
    b = c;
  }

  document.getElementById("res").innerHTML = seq;
}