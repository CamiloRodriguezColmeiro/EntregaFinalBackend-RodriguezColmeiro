const socket = io();
const msg = document.getElementById("msg");

socket.on("products", (products) => {
  const list = document.getElementById("product-list");
  list.innerHTML = "";
  products.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.title} - $${p.price} (ID: ${p._id}) | code: ${p.code} | stock: ${p.stock} | cat: ${p.category}`;
    list.appendChild(li);
  });
});

socket.on("productError", (errorText) => {
  msg.textContent = errorText || "Error desconocido";
  setTimeout(() => (msg.textContent = ""), 4000);
});

document.getElementById("product-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;

  const product = {
    title: form.title.value.trim(),
    description: form.description.value.trim(),
    code: form.code.value.trim(),
    price: Number(form.price.value),
    stock: Number(form.stock.value),
    status: !!form.status.checked,
    category: form.category.value.trim(),
    thumbnails: form.thumbnails.value
      ? form.thumbnails.value.split(",").map(s => s.trim()).filter(Boolean)
      : []
  };

  if (!product.title || !product.description || !product.code || !product.category) {
    msg.textContent = "Completa todos los campos obligatorios.";
    return;
  }
  if (!Number.isFinite(product.price) || !Number.isFinite(product.stock)) {
    msg.textContent = "Precio y stock deben ser numericos.";
    return;
  }

  socket.emit("newProduct", product, (ack) => {
    if (!ack?.ok) {
      msg.textContent = ack?.error || "No se pudo crear el producto.";
    } else {
      msg.textContent = "Producto creado";
      form.reset();
      form.status.checked = true;
      setTimeout(() => (msg.textContent = ""), 2000);
    }
  });
});

document.getElementById("delete-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = e.target.id.value.trim();
  if (!id) {
    msg.textContent = "Indica un ID valido.";
    return;
  }
  socket.emit("deleteProduct", id, (ack) => {
    if (!ack?.ok) {
      msg.textContent = ack?.error || "No se pudo eliminar el producto.";
    } else {
      msg.textContent = "Producto eliminado";
      e.target.reset();
      setTimeout(() => (msg.textContent = ""), 2000);
    }
  });
});