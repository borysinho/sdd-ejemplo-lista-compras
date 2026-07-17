const products = [];
let nextProductId = 1;

const form = document.querySelector("#product-form");
const productNameInput = document.querySelector("#product-name");
const productError = document.querySelector("#product-error");
const productList = document.querySelector("#product-list");
const emptyState = document.querySelector("#empty-state");
const pendingCount = document.querySelector("#pending-count");

function getPendingTotal() {
  return products.filter((product) => !product.comprado).length;
}

function createProduct(nombre) {
  return {
    id: nextProductId++,
    nombre,
    comprado: false,
  };
}

function togglePurchased(productId, comprado) {
  const product = products.find((currentProduct) => currentProduct.id === productId);

  if (!product) {
    return;
  }

  product.comprado = comprado;
}

function renderProducts() {
  productList.innerHTML = "";
  emptyState.classList.toggle("is-hidden", products.length > 0);
  pendingCount.textContent = String(getPendingTotal());

  products.forEach((product) => {
    const item = document.createElement("li");
    item.className = `product-item${product.comprado ? " is-purchased" : ""}`;
    item.dataset.productId = String(product.id);
    item.dataset.comprado = String(product.comprado);

    const toggleLabel = document.createElement("label");
    toggleLabel.className = "product-toggle";

    const toggle = document.createElement("input");
    toggle.className = "product-checkbox";
    toggle.type = "checkbox";
    toggle.checked = product.comprado;
    toggle.dataset.productId = String(product.id);
    toggle.setAttribute(
      "aria-label",
      `${product.comprado ? "Desmarcar" : "Marcar"} ${product.nombre} como comprado`,
    );

    const name = document.createElement("span");
    name.className = "product-name";
    name.textContent = product.nombre;

    const status = document.createElement("span");
    status.className = "product-status";
    status.textContent = product.comprado ? "Comprado" : "Pendiente";

    toggleLabel.append(toggle, name);
    item.append(toggleLabel, status);
    productList.append(item);
  });
}

function showValidationError(message) {
  productError.textContent = message;
  productNameInput.setAttribute("aria-invalid", "true");
}

function clearValidationError() {
  productError.textContent = "";
  productNameInput.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const productName = productNameInput.value.trim();

  if (!productName) {
    showValidationError("El nombre del producto es obligatorio.");
    productNameInput.focus();
    return;
  }

  products.push(createProduct(productName));
  productNameInput.value = "";
  clearValidationError();
  renderProducts();
});

productList.addEventListener("change", (event) => {
  if (!event.target.classList.contains("product-checkbox")) {
    return;
  }

  togglePurchased(Number(event.target.dataset.productId), event.target.checked);
  renderProducts();
});

renderProducts();
