(function exposeShoppingListActions(global) {
  const state = global.shoppingListState;

  function normalizeProductName(productName) {
    return productName.trim();
  }

  function addProductFromInput(productName) {
    const normalizedName = normalizeProductName(productName);

    if (!normalizedName) {
      return {
        ok: false,
        error: "El nombre del producto es obligatorio.",
      };
    }

    state.addProduct(normalizedName);

    return {
      ok: true,
      error: "",
    };
  }

  function togglePurchased(productId, comprado) {
    state.setPurchased(productId, comprado);
  }

  global.shoppingListActions = {
    addProductFromInput,
    togglePurchased,
  };
})(window);
