document.getElementById("btn3").onclick = () => {
  document.getElementById("parrafo3").textContent = "Texto cambiado dinámicamente";
};

document.getElementById("btn4").onclick = () => {
  const p = document.getElementById("parrafo4");
  p.textContent = p.textContent === "Texto original" ? "Texto alternado" : "Texto original";
};

document.getElementById("btn5").onclick = () => {
  document.body.classList.toggle("oscuro");
};

let valor = 0;
document.getElementById("mas").onclick = () => {
  valor++;
  document.getElementById("valor").textContent = valor;
  document.getElementById("msg6").textContent = valor > 0 ? "Positivo" : valor < 0 ? "Negativo" : "";
};
document.getElementById("menos").onclick = () => {
  valor--;
  document.getElementById("valor").textContent = valor;
  document.getElementById("msg6").textContent = valor > 0 ? "Positivo" : valor < 0 ? "Negativo" : "";
};

document.getElementById("add7").onclick = () => {
  const txt = document.getElementById("input7").value;
  if (txt.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = txt;
    document.getElementById("lista7").appendChild(li);
  }
};
document.getElementById("del7").onclick = () => {
  const lista = document.getElementById("lista7");
  if (lista.lastChild) lista.removeChild(lista.lastChild);
};

document.getElementById("form8").onsubmit = (e) => {
  e.preventDefault();
  let ok = true;

  const nombre = document.getElementById("nombre8").value.trim();
  const correo = document.getElementById("correo8").value.trim();

  const errN = document.getElementById("err-nombre8");
  const errC = document.getElementById("err-correo8");

  errN.textContent = nombre === "" ? "Nombre requerido" : "";
  errC.textContent = correo === "" || !correo.includes("@") ? "Correo inválido" : "";

  if (errN.textContent !== "" || errC.textContent !== "") ok = false;
  if (ok) alert("Formulario válido");
};

document.querySelectorAll("#mini9 img").forEach(img => {
  img.onclick = () => {
    document.getElementById("imgGrande").src = img.dataset.grande;
  };
});

document.getElementById("btn10").onclick = () => {
  let html = "<table><tr><th>i</th><th>i²</th></tr>";
  for (let i = 1; i <= 10; i++) {
    html += `<tr><td>${i}</td><td>${i * i}</td></tr>`;
  }
  html += "</table>";
  document.getElementById("tabla10").innerHTML = html;
};

document.getElementById("ul11").onclick = (e) => {
  if (e.target.tagName === "LI") {
    alert("Clic en: " + e.target.textContent);
  }
};

document.getElementById("animar12").onclick = () => {
  document.getElementById("cuadro").classList.add("mover");
};
document.getElementById("reset12").onclick = () => {
  document.getElementById("cuadro").classList.remove("mover");
};

let usuarios = [];
document.getElementById("form13").onsubmit = (e) => {
  e.preventDefault();
  const nombre = document.getElementById("u-nombre").value.trim();
  const edad = document.getElementById("u-edad").value.trim();
  if (nombre !== "" && edad !== "") {
    usuarios.push({ nombre, edad });
    mostrarUsuarios();
    document.getElementById("users-msg").textContent = "Usuario añadido";
  }
};

function mostrarUsuarios() {
  const body = document.querySelector("#tabla13 tbody");
  body.innerHTML = "";
  usuarios.forEach((u, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.nombre}</td>
      <td>${u.edad}</td>
      <td><button data-i="${i}" class="borrar13">X</button></td>
    `;
    body.appendChild(tr);
  });
  document.querySelectorAll(".borrar13").forEach(btn => {
    btn.onclick = () => {
      usuarios.splice(btn.dataset.i, 1);
      mostrarUsuarios();
    };
  });
}

document.getElementById("btn14").onclick = () => {
  const obj = { producto: "Laptop", precio: 2500, stock: true };
  alert(JSON.stringify(obj));
};

document.getElementById("btn15").onclick = () => {
  const cadena = '{"nombre":"Ana","edad":21}';
  const obj = JSON.parse(cadena);
  document.getElementById("p15").textContent = "Nombre: " + obj.nombre + ", Edad: " + obj.edad;
};

document.getElementById("btn16").onclick = () => {
  const productos = [
    { nombre: "Pan", precio: 2 },
    { nombre: "Leche", precio: 4 },
    { nombre: "Huevos", precio: 8 }
  ];
  const lista = document.getElementById("ul16");
  lista.innerHTML = "";
  productos.forEach(p => {
    const li = document.createElement("li");
    li.textContent = JSON.stringify(p);
    lista.appendChild(li);
  });
};

document.getElementById("save17").onclick = () => {
  const obj = {
    nombre: document.getElementById("name17").value,
    correo: document.getElementById("email17").value,
    rol: document.getElementById("role17").value
  };
  localStorage.setItem("perfil17", JSON.stringify(obj));
};
document.getElementById("load17").onclick = () => {
  const data = localStorage.getItem("perfil17");
  document.getElementById("out17").textContent = data ? data : "No hay datos";
};

document.getElementById("btn18").onclick = () => {
  const libros = [
    { titulo: "FP2", autor: "Marco Aedo" },
    { titulo: "FP1", autor: "Edwar Saire" },
    { titulo: "Introduccion C.", autor: "Giovanni Cabrera" }
  ];
  let html = "<table><tr><th>Título</th><th>Autor</th></tr>";
  libros.forEach(l => {
    html += `<tr><td>${l.titulo}</td><td>${l.autor}</td></tr>`;
  });
  html += "</table>";
  document.getElementById("tabla18").innerHTML = html;
};

document.getElementById("btn19").onclick = () => {
  const persona = { nombre: "Luis", edad: 22 };
  persona.edad = 23;
  document.getElementById("out19").textContent = JSON.stringify(persona, null, 2);
};

document.getElementById("btn20").onclick = () => {
  const obj = { nombre: document.getElementById("nombre20").value };
  alert(JSON.stringify(obj));
};

document.getElementById("btn21").onclick = () => {
  const tareas = [
    { tarea: "Estudiar", hecho: false },
    { tarea: "Copiar cursos", hecho: true }
  ];
  const ul = document.getElementById("ul21");
  ul.innerHTML = "";
  tareas.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t.tarea + " - " + (t.hecho ? "Hecho" : "Pendiente");
    ul.appendChild(li);
  });
};

document.getElementById("form22").onsubmit = (e) => {
  e.preventDefault();
  const obj = {
    nombre: document.getElementById("p-nombre").value,
    edad: document.getElementById("p-edad").value,
    pais: document.getElementById("p-pais").value
  };
  localStorage.setItem("perfil22", JSON.stringify(obj));
  mostrarPerfil22();
};

function mostrarPerfil22() {
  const data = localStorage.getItem("perfil22");
  if (data) {
    const p = JSON.parse(data);
    document.getElementById("perfil22").textContent =
      `${p.nombre}, ${p.edad} años, ${p.pais}`;
  }
}
mostrarPerfil22();