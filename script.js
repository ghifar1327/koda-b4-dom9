const input = document.getElementById("suhu");
const table = document.getElementsByTagName("table")[0];
const btn = document.getElementsByTagName("button")[0];
const tbody = document.getElementsByTagName('tbody')[0] 

function fahrenheit(suhu) {
  return (suhu * 9) / 5 + 32;
}

function reamur(suhu) {
  return (suhu * 4) / 5;
}

function kelvin(suhu) {
  return suhu + 273.15;
}

btn.addEventListener("click", (e) => {
  e.preventDefault();
  const suhuValue = Number(input.value);

  if (isNaN(suhuValue)) {
    alert("input tidak sesuai");
    input.value = ''
  } else {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${suhuValue}</td>
      <td>${fahrenheit(suhuValue)}</td>
      <td>${reamur(suhuValue)}</td>
      <td>${kelvin(suhuValue)}</td>
    `;
    tbody.appendChild(tr);
    input.value =''
  }
});
