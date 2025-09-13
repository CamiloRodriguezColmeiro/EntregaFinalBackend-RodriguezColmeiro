const CART_ID = "68c5dcfe0c013ef8c857d308"; // reemplazar carrito aca para poder agregar productos.

document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", async () => {
    const pid = btn.dataset.id;

    try {
      const res = await fetch(`/api/carts/${CART_ID}/product/${pid}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });

      if (!res.ok) throw new Error("Error al agregar al carrito");
      alert("Producto agregado al carrito");
    } catch (err) {
      alert(err.message);
    }
  });
});