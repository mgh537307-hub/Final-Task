function sayHello() {
  alert("اهلا وسهلا بك في صفحتي عن منصات التعلم الإلكتروني");
}

function changeColor() {
  document.body.style.backgroundColor = "lightyellow";
}

function toggleTable() {
  var table = document.getElementById("myTable");
  if (table.style.display == "none") {
    table.style.display = "table";
  } else {
    table.style.display = "none";
  }
}