const BASE_URL = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const form = document.querySelector("form");
const amountInput = document.querySelector(".amount input");
const fromCurr = document.querySelector('select[name="from"]');
const toCurr = document.querySelector('select[name="to"]');
const msg = document.querySelector(".msg");
const swapIcon = document.querySelector(".dropdown i");

for (const select of dropdowns) {
  for (const currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

   
    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  
  select.addEventListener("change", (e) => updateFlag(e.target));
}


function updateFlag(element) {
  const countryCode = countryList[element.value];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

async function updateExchangeRate() {
  let amtValue = parseFloat(amountInput.value);

  if (isNaN(amtValue) || amtValue < 1) {
    amtValue = 1;
    amountInput.value = "1";
  }

  msg.innerText = "Getting exchange rate...";

  try {
    const response = await fetch(`${BASE_URL}/${fromCurr.value}`);
    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();
    const rate = data.rates[toCurr.value];

    if (!rate) {
      msg.innerText = "Rate not available for this currency.";
      return;
    }

    const finalAmount = (amtValue * rate).toFixed(2);
    msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "Something went wrong. Please try again.";
    console.error(error);
  }
}


form.addEventListener("submit", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

// 
swapIcon.addEventListener("click", () => {
  [fromCurr.value, toCurr.value] = [toCurr.value, fromCurr.value];
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});


window.addEventListener("load", updateExchangeRate);