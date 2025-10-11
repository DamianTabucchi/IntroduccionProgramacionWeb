const productos = [];
const lista = document.getElementById("lista-productos");
const form = document.getElementById("form-producto");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Tomar los valores del formulario
  const id = Number(document.getElementById("prod-id").value);
  const descripcion = document.getElementById("prod-desc").value;
  const precio = Number(document.getElementById("prod-precio").value);

  // Crear un objeto producto y agregarlo al arreglo
  productos.push({ id, descripcion, precio });

  // Ordenar por ID (ascendente)
  productos.sort((a, b) => a.id - b.id);

  // Mostrar la lista
  lista.innerHTML = "";
  for (const p of productos) {
    const li = document.createElement("li");
    li.textContent = `ID: ${p.id} | ${p.descripcion} | $${p.precio}`;
    lista.appendChild(li);
  }

  // Limpiar el formulario
  form.reset();
  document.getElementById("prod-id").focus();
});
