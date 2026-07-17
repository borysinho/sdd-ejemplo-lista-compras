(function exposeShoppingListState(global) {
  const products = [];
  let nextProductId = 1;

  function getProducts() {
    return products;
  }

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

  function addProduct(nombre) {
    const product = createProduct(nombre);
    products.push(product);
    return product;
  }

  function setPurchased(productId, comprado) {
    const product = products.find((currentProduct) => currentProduct.id === productId);

    if (!product) {
      return null;
    }

    product.comprado = comprado;
    return product;
  }

  global.shoppingListState = {
    addProduct,
    getPendingTotal,
    getProducts,
    setPurchased,
  };
})(window);
