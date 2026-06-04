let index = {};

let selected = {
  year: "",
  make: "",
  model: "",
  productType: "",
};

function populate(id, values) {
  const element = document.getElementById(id);
  element.innerHTML = `<option value="">Select ${id.at(0).toUpperCase() + id.slice(1)}</option>`;
  values.forEach((value) => {
    const option_element = document.createElement("option");
    option_element.value = value;
    option_element.textContent = value;
    element.appendChild(option_element);
  });
  element.disabled = values.length === 0;
}

function reset(...ids) {
  ids.forEach((id) => {
    populate(id, []);
    selected[id] = "";
  });
  document.getElementById("submitBtn").disabled = true;
}

document.getElementById("year").addEventListener("change", (event) => {
  selected.year = event.target.value;
  reset("make", "model", "productType");
  if (!selected.year) return;
  populate("make", Object.keys(index[selected.year]).sort());
});

document.getElementById("make").addEventListener("change", (event) => {
  selected.make = event.target.value;
  reset("model", "productType");
  if (!selected.make) return;
  populate("model", Object.keys(index[selected.year][selected.make]).sort());
});

document.getElementById("model").addEventListener("change", (event) => {
  selected.model = event.target.value;
  reset("productType");
  if (!selected.model) return;
  populate(
    "productType",
    Object.keys(index[selected.year][selected.make][selected.model]).sort(),
  );
});

document.getElementById("productType").addEventListener("change", (event) => {
  selected.productType = event.target.value;
  document.getElementById("submitBtn").disabled = !selected.productType;
});

document.getElementById("partsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const url =
    index[selected.year][selected.make][selected.model][selected.productType];
  if (url) {
    window.location.href = url;
  } else {
    alert("No matching result found");
  }
});

// On page load: fetch pre-built index
fetch("data-index.json")
  .then((res) => res.json())
  .then((data) => {
    index = data;
    populate("year", Object.keys(index).reverse());
  });
