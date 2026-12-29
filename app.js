(function () {
  const cfg = window.SITE_CONFIG || {
    FINANZAS_URL: "https://gumroad.com/",
    FITCOACH_URL: "https://gumroad.com/",
    FINANZAS_COUPON: "LANZAMIENTO2027",
    FITCOACH_COUPON: "ENERO2027",
  };

  // Enlaces y cupones desde config.js
  const setHref = (id, url) => {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  };
  setHref("bridgeCta", cfg.FINANZAS_URL);
  setHref("finCta", cfg.FINANZAS_URL);
  setHref("fitCta", cfg.FITCOACH_URL);

  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el && txt) el.textContent = txt;
  };
  setText("bridgeCoupon", cfg.FINANZAS_COUPON);
  setText("finCoupon", cfg.FINANZAS_COUPON);
  setText("fitCoupon", cfg.FITCOACH_COUPON);

  // Copiar cupón en 1 clic
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.getAttribute("data-copy-target");
      const code = cfg[key] || "";
      if (!code) return;
      const original = btn.innerHTML;
      try {
        await navigator.clipboard.writeText(code);
      } catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = code;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      btn.classList.add("copied");
      btn.textContent = `¡Copiado: ${code}!`;
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = original;
      }, 2000);
    });
  });

  // Calculadora en vivo (mismas fórmulas exactas que Calculadora_Tarifas del Excel)
  const inputs = [
    "currency",
    "netIncome",
    "expenses",
    "taxPct",
    "vacationWeeks",
    "offDays",
    "hoursWeek",
    "billablePct",
    "projectHours",
  ];

  const num = (id, fallback) => {
    const val = parseFloat(document.getElementById(id).value);
    return Number.isFinite(val) ? val : fallback;
  };

  const fmtMoney = (value, symbol) => {
    const safe = Number.isFinite(value) ? value : 0;
    const formatted = Math.round(safe).toLocaleString("es-ES");
    return symbol === "€" ? `${formatted} €` : `${symbol} ${formatted}`;
  };

  const fmtMoneyDec = (value, symbol) => {
    const safe = Number.isFinite(value) ? value : 0;
    const formatted = safe.toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return symbol === "€" ? `${formatted} €` : `${symbol} ${formatted}`;
  };

  function recalculate() {
    const symbol = document.getElementById("currency").value || "€";
    const netIncome = Math.max(0, num("netIncome", 36000));
    const expenses = Math.max(0, num("expenses", 6000));
    const taxRate = Math.min(0.85, Math.max(0, num("taxPct", 25) / 100));
    const vacationWeeks = Math.min(50, Math.max(0, num("vacationWeeks", 4)));
    const offDays = Math.max(0, num("offDays", 12));
    const hoursWeek = Math.max(1, num("hoursWeek", 38));
    const billableRate = Math.min(1, Math.max(0.05, num("billablePct", 65) / 100));
    const projectHours = Math.max(1, num("projectHours", 25));

    const grossNeeded = netIncome / (1 - taxRate) + expenses;
    const billableHours = Math.max(
      1,
      (52 - vacationWeeks) * (hoursWeek * billableRate) - offDays * (hoursWeek / 5) * billableRate
    );
    const minHourly = grossNeeded / billableHours;
    const recHourly = minHourly * 1.2;
    const dayRate = recHourly * 8;
    const monthlyGross = grossNeeded / 12;

    const roundTo10 = (v) => Math.round(v / 10) * 10;
    const pkgBasic = roundTo10(projectHours * recHourly * 1.15);
    const pkgRec = roundTo10(pkgBasic * 1.25);
    const pkgVip = roundTo10(pkgBasic * 1.6);

    setText("outMinRate", fmtMoneyDec(minHourly, symbol));
    setText("outRecRate", fmtMoneyDec(recHourly, symbol));
    setText("outDayRate", fmtMoney(dayRate, symbol));
    setText("outMonthlyGross", fmtMoney(monthlyGross, symbol));
    setText("outBillableHours", `${Math.round(billableHours).toLocaleString("es-ES")} h facturables/año`);
    setText("outPkgBasic", fmtMoney(pkgBasic, symbol));
    setText("outPkgRec", fmtMoney(pkgRec, symbol));
    setText("outPkgVip", fmtMoney(pkgVip, symbol));
  }

  inputs.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", recalculate);
      el.addEventListener("change", recalculate);
    }
  });

  recalculate();
})();
