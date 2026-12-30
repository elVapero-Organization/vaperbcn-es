(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#burger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => menu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });

  // Filtro de modelos por marca y nicotina
  const filt = $("#filt");
  if (filt) {
    const cards = [...document.querySelectorAll("#cat .card")], out = $("#cuenta");
    const apply = () => {
      const f = new FormData(filt);
      cards.forEach((c) => { c.hidden = ["m", "n"].some((k) => f.get(k) && c.dataset[k] !== f.get(k)); });
      const n = cards.filter((c) => !c.hidden).length;
      out.textContent = n === 0 ? "No hay ninguno así. Prueba a cambiar un filtro." : n === 1 ? "1 modelo" : `${n} modelos`;
    };
    filt.hidden = false;
    filt.addEventListener("change", apply);
    apply();
  }

  // ¿Dónde estás? La respuesta viene en la propia opción
  const sel = $("#sitio");
  if (sel) {
    const res = $("#res"), t = { no: "No", si: "Sí", pregunta: "Pregunta" };
    const show = () => {
      const o = sel.selectedOptions[0];
      res.className = "res " + o.value;
      res.firstElementChild.textContent = t[o.value];
      res.lastElementChild.textContent = o.dataset.x;
    };
    sel.addEventListener("change", show);
    show();
  }
})();
