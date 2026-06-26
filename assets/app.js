const data = window.TRUST_RADAR_DATA;

const riskClass = (risk) => {
  const normalized = String(risk).toLowerCase();
  if (normalized.includes("差异较大") || normalized.includes("high")) return "high";
  if (normalized.includes("建议") || normalized.includes("观察") || normalized.includes("medium") || normalized.includes("watch")) return "medium";
  return "low";
};

const scoreBar = (value) => `<div class="scorebar" aria-label="${value}"><span style="width:${value}%"></span></div>`;

const money = (value) => `¥${Number(value).toFixed(value >= 1 ? 2 : 3)}`;

const modelNames = [...new Set(data.comparisons.map((item) => item.model))];

const channelVerdict = (item) => {
  if (item.identity < 75 || item.context < 80 || item.priceTrust < 65) return ["差异较大", "high"];
  if (item.identity < 90 || item.context < 92 || item.priceTrust < 80) return ["建议复测", "medium"];
  return ["接近基准", "low"];
};

const packagesFor = (item) =>
  item.plans || [
    {
      name: "标准套餐",
      billing: "按量计费",
      inputPrice: item.inputPrice,
      outputPrice: item.outputPrice,
      priceIndex: item.priceIndex,
      priceTrust: item.priceTrust
    }
  ];

const cheapestPackage = (item) => [...packagesFor(item)].sort((a, b) => a.outputPrice - b.outputPrice)[0];

const fillModelSelect = (selector) => {
  const element = document.querySelector(selector);
  element.innerHTML = modelNames.map((model) => `<option value="${model}">${model}</option>`).join("");
};

const officialRowFor = (rows) =>
  rows.find((item) => item.channel.toLowerCase().includes("official") || item.channel.includes("官方")) || rows[0];

document.querySelector("#updatedAt").textContent = data.updatedAt;

document.querySelector("#stats").innerHTML = data.stats
  .map(
    (item) => `
      <article class="stat-card">
        <span>${item.label}</span>
        <strong>${item.value}</strong>
        <span>${item.delta}</span>
      </article>
    `
  )
  .join("");

document.querySelector("#modelRows").innerHTML = data.models
  .map(
    (model) => `
      <tr>
        <td><strong>${model.name}</strong><br><span class="muted">${model.family}</span></td>
        <td>${model.provider}</td>
        <td>${scoreBar(model.popularity)}</td>
        <td>${model.capability}</td>
        <td>${model.reasoning}</td>
        <td>${model.coding}</td>
        <td>${model.chinese}</td>
        <td>${model.channels}</td>
        <td><span class="badge ${riskClass(model.risk)}">${model.risk}</span></td>
      </tr>
    `
  )
  .join("");

document.querySelector("#channelCards").innerHTML = data.channels
  .map(
    (channel) => `
      <article class="channel-card">
        <div class="channel-card-head">
          <div>
            <h3>${channel.name}</h3>
            <small>${channel.type} · ${channel.base}</small>
          </div>
          <div class="trust-score">${channel.trust}</div>
        </div>
        <div class="metric-row"><span>模型一致性</span><strong>${channel.consistency}</strong></div>
        <div class="metric-row"><span>价格透明度</span><strong>${channel.transparency}</strong></div>
        <div class="metric-row"><span>稳定性</span><strong>${channel.stability}</strong></div>
        <div class="metric-row"><span>价格形态</span><strong>${channel.price}</strong></div>
        <div class="chip-list">
          ${channel.flags.map((flag) => `<span class="chip">${flag}</span>`).join("")}
        </div>
      </article>
    `
  )
  .join("");

fillModelSelect("#heroModelSelect");
fillModelSelect("#modelPriceSelect");
fillModelSelect("#modelCompareSelect");

const renderPricing = (modelName) => {
  const rows = data.comparisons.filter((item) => item.model === modelName);
  const packageRows = rows.flatMap((item) =>
    packagesFor(item).map((plan) => ({
      ...item,
      planName: plan.name,
      billing: plan.billing,
      inputPrice: plan.inputPrice,
      outputPrice: plan.outputPrice,
      priceIndex: plan.priceIndex,
      priceTrust: plan.priceTrust
    }))
  );
  const sorted = [...packageRows].sort((a, b) => a.outputPrice - b.outputPrice);
  const official = officialRowFor(rows);
  const officialPlan = packagesFor(official)[0];
  const cheapest = sorted[0];
  const mostTrusted = [...packageRows].sort((a, b) => b.priceTrust - a.priceTrust)[0];

  document.querySelector("#priceSummary").innerHTML = `
    <article class="summary-tile">
      <span>当前模型</span>
      <strong>${modelName}</strong>
    </article>
    <article class="summary-tile">
      <span>官方参考价</span>
      <strong>${money(officialPlan.inputPrice)} / ${money(officialPlan.outputPrice)}</strong>
    </article>
    <article class="summary-tile">
      <span>最低套餐</span>
      <strong>${cheapest.channel} · ${cheapest.planName}</strong>
    </article>
    <article class="summary-tile">
      <span>价格可信度最高</span>
      <strong>${mostTrusted.channel} · ${mostTrusted.planName}</strong>
    </article>
  `;

  document.querySelector("#priceRows").innerHTML = packageRows
    .map((item) => {
      const [verdict, status] = channelVerdict(item);
      return `
        <tr>
          <td><strong>${item.channel}</strong><br><span class="muted">${item.currency || "人民币 / 百万 tokens"}</span></td>
          <td><strong>${item.planName}</strong></td>
          <td>${item.billing}</td>
          <td>${money(item.inputPrice)}</td>
          <td>${money(item.outputPrice)}</td>
          <td>${item.priceIndex}%</td>
          <td>${scoreBar(item.priceTrust)}</td>
          <td>${item.capability}</td>
          <td>${item.identity}</td>
          <td><span class="badge ${status}">${verdict}</span></td>
        </tr>
      `;
    })
    .join("");
};

const renderComparison = (modelName) => {
  const rows = data.comparisons.filter((item) => item.model === modelName);
  document.querySelector("#comparisonList").innerHTML = rows
    .map(
      (item) => {
        const [verdict, status] = channelVerdict(item);
        const bestPlan = cheapestPackage(item);
        return `
          <article class="comparison-item">
            <div class="comparison-title">
              <h3>${item.channel}</h3>
              <span class="badge ${status}">${verdict}</span>
            </div>
            <p class="comparison-note">最低套餐：${bestPlan.name}，输出价 ${money(bestPlan.outputPrice)} / 百万 tokens，计费方式：${bestPlan.billing}</p>
            <div class="comparison-bars">
              <div class="mini-bar"><span>能力 ${item.capability}</span>${scoreBar(item.capability)}</div>
              <div class="mini-bar"><span>延迟 ${item.latency}s</span>${scoreBar(Math.max(12, 100 - item.latency * 12))}</div>
              <div class="mini-bar"><span>上下文 ${item.context}</span>${scoreBar(item.context)}</div>
              <div class="mini-bar"><span>身份一致性 ${item.identity}</span>${scoreBar(item.identity)}</div>
              <div class="mini-bar"><span>最低套餐 ${bestPlan.priceIndex}%</span>${scoreBar(Math.min(bestPlan.priceIndex, 100))}</div>
              <div class="mini-bar"><span>价格可信度 ${bestPlan.priceTrust}</span>${scoreBar(bestPlan.priceTrust)}</div>
            </div>
          </article>
        `;
      }
    )
    .join("");
};

const syncModelViews = (modelName) => {
  const rows = data.comparisons.filter((item) => item.model === modelName);
  const packageRows = rows.flatMap((item) =>
    packagesFor(item).map((plan) => ({
      ...item,
      planName: plan.name,
      billing: plan.billing,
      inputPrice: plan.inputPrice,
      outputPrice: plan.outputPrice,
      priceIndex: plan.priceIndex,
      priceTrust: plan.priceTrust
    }))
  );
  const cheapest = [...packageRows].sort((a, b) => a.outputPrice - b.outputPrice)[0];
  const trustedRows = rows.filter((item) => item.identity >= 90 && item.context >= 92 && item.priceTrust >= 80);
  const trusted = trustedRows[0] || officialRowFor(rows);
  const retestCount = rows.filter((item) => item.identity < 90 || item.context < 92 || item.priceTrust < 80).length;

  document.querySelector("#heroModelSelect").value = modelName;
  document.querySelector("#modelPriceSelect").value = modelName;
  document.querySelector("#modelCompareSelect").value = modelName;
  document.querySelector("#heroCheapestPlan").textContent = `${cheapest.channel} · ${cheapest.planName}`;
  document.querySelector("#heroTrustedChannel").textContent = trusted.channel;
  document.querySelector("#heroRetestCount").textContent = `${retestCount} 个渠道`;
  renderPricing(modelName);
  renderComparison(modelName);
};

syncModelViews(modelNames[0]);

document.querySelector("#heroModelSelect").addEventListener("change", (event) => syncModelViews(event.target.value));
document.querySelector("#modelPriceSelect").addEventListener("change", (event) => syncModelViews(event.target.value));
document.querySelector("#modelCompareSelect").addEventListener("change", (event) => syncModelViews(event.target.value));

document.querySelector("#probeList").innerHTML = data.probes
  .map(
    (probe) => `
      <article class="probe-item">
        <div>
          <h3>${probe.name}</h3>
          <p>${probe.note}</p>
        </div>
        <span class="badge ${riskClass(probe.status)}">${probe.status} · ${probe.score}</span>
      </article>
    `
  )
  .join("");

document.querySelector("#contactGrid").innerHTML = data.contacts
  .map(
    (contact) => `
      <article class="contact-card">
        <strong>${contact.label}</strong>
        <span>${contact.value}</span>
      </article>
    `
  )
  .join("");

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});
