const goldAPI = "https://api.exchangerate.host/commodities/gold";
const fxAPI = "https://api.exchangerate.host/latest?base=USD";

const countrySelect = document.getElementById("countrySelect");
const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");
const result = document.getElementById("result");

const ouncePriceEl = document.getElementById("ouncePrice");
const gram24USD = document.getElementById("gram24USD");
const gram21USD = document.getElementById("gram21USD");
const gram18USD = document.getElementById("gram18USD");
const gram24Local = document.getElementById("gram24Local");
const gram21Local = document.getElementById("gram21Local");
const gram18Local = document.getElementById("gram18Local");
const usdRateEl = document.getElementById("usdRate");
const note = document.getElementById("note");

document.getElementById("reloadBtn").addEventListener("click", getData);
document.getElementById("homeBtn").addEventListener("click", () => window.scrollTo(0, 0));

async function getData() {
  const currency = countrySelect.value;
  showLoader(true);
  showError("");
  result.classList.add("hidden");

  try {
    // جلب سعر الذهب بالأونصة بالدولار
    const goldRes = await fetch(goldAPI);
    const goldData = await goldRes.json();

    if (!goldData || !goldData.price) throw new Error("تعذر جلب بيانات الذهب");
    const ounceUSD = goldData.price;
    const gram24 = ounceUSD / 31.1;
    const gram21 = gram24 * 0.875;
    const gram18 = gram24 * 0.75;

    // جلب سعر الصرف
    const fxRes = await fetch(fxAPI);
    const fxData = await fxRes.json();
    const rate = fxData.rates[currency];
    if (!rate) throw new Error("تعذر جلب بيانات العملة");

    // حساب الأسعار بالعملة المحلية
    const g24local = gram24 * rate;
    const g21local = gram21 * rate;
    const g18local = gram18 * rate;

    // عرض النتائج
    ouncePriceEl.textContent = ounceUSD.toFixed(2) + " $";
    gram24USD.textContent = gram24.toFixed(2) + " $";
    gram21USD.textContent = gram21.toFixed(2) + " $";
    gram18USD.textContent = gram18.toFixed(2) + " $";

    gram24Local.textContent = g24local.toFixed(2) + " " + currency;
    gram21Local.textContent = g21local.toFixed(2) + " " + currency;
    gram18Local.textContent = g18local.toFixed(2) + " " + currency;

    usdRateEl.textContent = rate.toFixed(3) + " " + currency;
    note.textContent = "آخر تحديث: " + new Date().toLocaleString("ar-EG");

    result.classList.remove("hidden");
  } catch (err) {
    showError(err.message);
  } finally {
    showLoader(false);
  }
}

function showLoader(state) {
  loader.classList.toggle("hidden", !state);
}

function showError(msg) {
  errorDiv.textContent = msg;
  if (msg) errorDiv.classList.remove("hidden");
}

getData();