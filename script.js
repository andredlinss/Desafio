const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");
const currencySelectFrom = document.querySelector(".currency-select-from");
const replaceButton = document.querySelector(".replace-button");

const inputCurrency = document.querySelector(".input-currency");
const currencyValueToConvert = document.querySelector(".currency-value-to-convert",); // valor na moeda "de"
const currencyValueConverted = document.querySelector(".currency-value"); // valor na moeda "para"

const currencyImgFrom = document.querySelector(".currency-img-from");
const currencyNameFrom = document.getElementById("currency-name-from");
const currencyImgTo = document.querySelector(".currency-img");
const currencyNameTo = document.getElementById("currency-name");

// dados de cada moeda: nome, imagem, código/local pro Intl.NumberFormat
// e "rate" = quantos reais vale 1 unidade dessa moeda (cotação de hoje)
const currencies = {
  real: {
    name: "Real",
    img: "./assets/real.png",
    locale: "pt-br",
    code: "BRL",
    rate: 1,
  },
  dolar: {
    name: "Dólar americano",
    img: "./assets/dolar.png",
    locale: "en-us",
    code: "USD",
    rate: 5.08,
  },
  euro: {
    name: "Euro",
    img: "./assets/euro.png",
    locale: "de-de",
    code: "EUR",
    rate: 5.86,
  },
  libra: {
    name: "Libra",
    img: "./assets/libra.png",
    locale: "en-uk",
    code: "GBP",
    rate: 6.85,
  },
  bitcoin: {
    name: "Bitcoin",
    img: "./assets/bitcoin.png",
    locale: "btc-us",
    code: "BTC",
    rate: 329595.49,
  },
  iene: {
    name: "Iene",
    img: "./assets/japao.png",
    locale: "ja-jp",
    code: "JPY",
    rate: 0.032,
  },
};

function formatCurrency(value, currencyData) {
  return new Intl.NumberFormat(currencyData.locale, {
    style: "currency",
    currency: currencyData.code,
  }).format(value);
}

function convertValues() {
  const inputCurrencyValue = parseFloat(inputCurrency.value) || 0;

  const fromData = currencies[currencySelectFrom.value];
  const toData = currencies[currencySelect.value];

  // passa o valor digitado pra reais (moeda "ponte") e depois pra moeda de destino
  const valueInReais = inputCurrencyValue * fromData.rate;
  const convertedValue = valueInReais / toData.rate;

  currencyValueToConvert.innerHTML = formatCurrency(
    inputCurrencyValue,
    fromData,
  );
  currencyValueConverted.innerHTML = formatCurrency(convertedValue, toData);
}

function updateCurrencyDisplay() {
  const fromData = currencies[currencySelectFrom.value];
  const toData = currencies[currencySelect.value];

  currencyImgFrom.src = fromData.img;
  currencyNameFrom.innerHTML = fromData.name;

  currencyImgTo.src = toData.img;
  currencyNameTo.innerHTML = toData.name;

  convertValues();
}

function replaceCurrencies() {
  const valorTemporario = currencySelectFrom.value;
  currencySelectFrom.value = currencySelect.value;
  currencySelect.value = valorTemporario;

  updateCurrencyDisplay();
}

currencySelect.addEventListener("change", updateCurrencyDisplay);
currencySelectFrom.addEventListener("change", updateCurrencyDisplay);
convertButton.addEventListener("click", convertValues);
replaceButton.addEventListener("click", replaceCurrencies);
