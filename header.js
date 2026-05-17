export function headerComponent() {
    const header = document.createElement("header");
    header.classList.add("header");
    header.innerHTML = "<h1>Productos disponibles</h1>";
    return header;
}
