const socket = io();

const form = document.getElementById("productForm");
const deleteForm = document.getElementById("deleteForm");
const list = document.getElementById("productList");

socket.on("productsUpdated", (products) => {
  list.innerHTML = "";

  products.forEach((product) => {
    list.innerHTML += `
      <li>
        ${product.id} - ${product.title} - $${product.price}
      </li>
    `;
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const product = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    code: document.getElementById("code").value,
    price: Number(document.getElementById("price").value),
    status: true,
    stock: Number(document.getElementById("stock").value),
    category: document.getElementById("category").value,
    thumbnails: []
  };

  socket.emit("addProduct", product);

  form.reset();
});

deleteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = document.getElementById("deleteId").value;

  socket.emit("deleteProduct", id);

  deleteForm.reset();
});