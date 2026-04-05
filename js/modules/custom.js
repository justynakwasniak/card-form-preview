/**
 * Inicjalizuje logikę formularza karty płatniczej.
 * Odpowiada za:
 * - aktualizację podglądu karty
 * - formatowanie numeru karty
 * - obsługę focus/blur
 * - animację logo oraz odwracanie karty (CVV)
 */

export default function () {
  const number = document.querySelector("#number");
  const holder = document.querySelector("#holder");
  const month = document.querySelector("#month");
  const year = document.querySelector("#year");
  const cvv = document.querySelector("#cvv");

  const inputNumber = document.querySelector("#text");
  const inputHolder = document.querySelector("#name");
  const inputMonth = document.querySelector("#monthInput");
  const inputYear = document.querySelector("#yearInput");
  const inputCvv = document.querySelector("#cvvInput");

  const card = document.querySelector(".card-preview");
  const brandWrapper = document.querySelector(".card-preview__brand-wrapper");

  const missingElements = [];

  if (!number) missingElements.push("#number");
  if (!holder) missingElements.push("#holder");
  if (!month) missingElements.push("#month");
  if (!year) missingElements.push("#year");
  if (!cvv) missingElements.push("#cvv");
  if (!inputNumber) missingElements.push("#text");
  if (!inputHolder) missingElements.push("#name");
  if (!inputMonth) missingElements.push("#monthInput");
  if (!inputYear) missingElements.push("#yearInput");
  if (!inputCvv) missingElements.push("#cvvInput");
  if (!card) missingElements.push(".card-preview");
  if (!brandWrapper) missingElements.push(".card-preview__brand-wrapper");

  if (missingElements.length) {
    console.error("Brakujące elementy DOM:", missingElements);

    const errorMessage = document.createElement("div");
    errorMessage.textContent =
      "Błąd: formularz nie został poprawnie załadowany.";
    errorMessage.style.color = "red";

    document.body.prepend(errorMessage);

    return;
  }
  /**
   * Formatuje numer karty do postaci XXXX XXXX XXXX XXXX.
   * Usuwa wszystkie znaki nienumeryczne i ogranicza długość do 16 cyfr.
   * Brakujące znaki uzupełnia symbolem '#'.
   *
   * @param {string} value - Wartość wpisana przez użytkownika
   * @returns {string} Sformatowany numer karty
   */
  function formatCardNumber(value) {
    let val = value.replace(/\D/g, "").slice(0, 16);
    val = val + "#".repeat(16 - val.length);
    return val.replace(/(.{4})/g, "$1 ").trim();
  }
  /**
   * Dodaje i usuwa klasę 'active' na wskazanym elemencie
   * w zależności od focus/blur na inpucie.
   *
   * @param {HTMLElement} input - Pole input
   * @param {HTMLElement} target - Element, który ma dostać klasę 'active'
   */
  function bindFocusClass(input, target) {
    input.addEventListener("focus", () => {
      target.classList.add("card-preview__number--active");
    });

    input.addEventListener("blur", () => {
      target.classList.remove("card-preview__number--active");
    });
  }

  number.textContent = "#### #### #### ####";

  let isVisa = true;
  // Przełączanie logo karty co 5 sekund

  setInterval(() => {
    isVisa = !isVisa;

    brandWrapper.classList.toggle("show-visa", isVisa);
    brandWrapper.classList.toggle("show-mastercard", !isVisa);
  }, 5000);
  // Aktualizacja numeru karty w podglądzie

  inputNumber.addEventListener("input", (e) => {
    number.textContent = formatCardNumber(e.target.value);
  });

  inputHolder.addEventListener("input", (e) => {
    holder.textContent = e.target.value || "FULL NAME";
  });

  inputMonth.addEventListener("change", (e) => {
    month.textContent = e.target.value || "MM";
  });

  inputYear.addEventListener("change", (e) => {
    year.textContent = e.target.value || "YY";
  });

  inputCvv.addEventListener("input", (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 3);
    cvv.textContent = val || "###";
  });

  bindFocusClass(inputNumber, number);
  bindFocusClass(inputHolder, holder.parentElement);

  bindFocusClass(inputMonth, month.closest(".card-preview__expiry"));

  bindFocusClass(inputYear, year.closest(".card-preview__expiry"));

  inputCvv.addEventListener("focus", () => {
    card.classList.add("is-flipped");
  });

  inputCvv.addEventListener("blur", () => {
    card.classList.remove("is-flipped");
  });
}
