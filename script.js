const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const toTop = document.getElementById("toTop");
const form = document.getElementById("riskTest");
const resultBox = document.getElementById("resultBox");
const calcBtn = document.getElementById("calcBtn");
const weeklyAmount = document.getElementById("weeklyAmount");
const calcResult = document.getElementById("calcResult");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const handleRiskTest = (event) => {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const checked = form.querySelectorAll("input:checked").length;
  resultBox.classList.add("show");
  resultBox.scrollIntoView({ behavior: "smooth", block: "start" });

  if (checked <= 1) {
    resultBox.innerHTML = `
      <strong>Resultado:</strong> por ahora marcaste pocas señales.
      Igual, está bueno prestar atención a cómo usás el celular, el dinero y las apuestas.
    `;
  } else if (checked <= 3) {
    resultBox.innerHTML = `
      <strong>Resultado:</strong> aparecen algunas señales de alerta.
      Puede servir hablarlo con alguien de confianza y revisar cuánto espacio ocupan las apuestas en tu rutina.
    `;
  } else {
    resultBox.innerHTML = `
      <strong>Resultado:</strong> marcaste varias señales importantes.
      No tenés que resolverlo solo. Buscar ayuda profesional o hablar con alguien cercano puede ser un primer paso.
    `;
  }
};

form.addEventListener("submit", handleRiskTest);
const submitButton = form.querySelector("button[type='submit']");
if (submitButton) {
  submitButton.addEventListener("click", handleRiskTest);
}

calcBtn.addEventListener("click", () => {
  const weekly = Number(weeklyAmount.value);

  if (!weekly || weekly < 0) {
    calcResult.textContent = "Ingresá un monto válido para hacer el cálculo.";
    return;
  }

  const monthly = weekly * 4;
  const yearly = weekly * 52;

  calcResult.innerHTML = `
    <strong>Con $${weekly.toLocaleString("es-AR")} por semana:</strong><br>
    En un mes serían aproximadamente <strong>$${monthly.toLocaleString("es-AR")}</strong>.<br>
    En un año serían aproximadamente <strong>$${yearly.toLocaleString("es-AR")}</strong>.<br><br>
    La idea no es solo mirar la plata, sino preguntarse cuánto tiempo, ansiedad y atención se van detrás de esa conducta.
  `;
});