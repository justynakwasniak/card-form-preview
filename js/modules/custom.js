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

  if (
    !number ||
    !holder ||
    !month ||
    !year ||
    !cvv ||
    !inputNumber ||
    !inputHolder ||
    !inputMonth ||
    !inputYear ||
    !inputCvv ||
    !card ||
    !brandWrapper
  ) {
    return;
  }

  function formatCardNumber(value) {
    let val = value.replace(/\D/g, "").slice(0, 16);
    val = val + "#".repeat(16 - val.length);
    return val.replace(/(.{4})/g, "$1 ").trim();
  }

  function bindFocusClass(input, target) {
    input.addEventListener("focus", () => {
      target.classList.add("active");
    });

    input.addEventListener("blur", () => {
      target.classList.remove("active");
    });
  }

  number.textContent = "#### #### #### ####";

  let isVisa = true;

  setInterval(() => {
    isVisa = !isVisa;

    brandWrapper.classList.toggle("show-visa", isVisa);
    brandWrapper.classList.toggle("show-mastercard", !isVisa);
  }, 5000);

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
