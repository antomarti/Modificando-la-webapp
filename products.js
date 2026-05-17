import productsList from "./products.json" with { type: "json" };
// 1. SOLO lógica de datos
function getProductsSortedByPrice() {
    return [...productsList].sort((a, b) => a.price - b.price);
}
// 2. SOLO creación de UI
export function productsListComponent() {
    const section = document.createElement("section");
    section.classList.add("products");
    const title = document.createElement("h2");
    title.textContent = "Lista de productos";
    const list = document.createElement("ul");
    const sortedProducts = getProductsSortedByPrice();
    sortedProducts.forEach((product) => {
        const listItem = document.createElement("li");
        listItem.textContent = `${product.title} - $${product.price}`;
        listItem.classList.add("product-item");
        list.appendChild(listItem);
    });
    section.appendChild(title);
    section.appendChild(list);
    return section;
}
