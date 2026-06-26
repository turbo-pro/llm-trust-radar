window.TRUST_RADAR_DATA = {
  updatedAt: "2026-06-26 16:45",
  stats: [
    { label: "已收录渠道", value: "12", delta: "4 个待补充" },
    { label: "模型别名", value: "86", delta: "34 个已复核" },
    { label: "测试探针", value: "420", delta: "动态题库" },
    { label: "复测提醒", value: "7", delta: "需要复核" }
  ],
  models: [
    {
      name: "GPT 最新旗舰模型",
      provider: "OpenAI",
      family: "闭源模型",
      popularity: 98,
      capability: 94,
      reasoning: 96,
      coding: 92,
      chinese: 89,
      latency: "2.8s",
      cost: "$$$$",
      channels: 6,
      risk: "接近基准"
    },
    {
      name: "Claude 最新 Sonnet",
      provider: "Anthropic",
      family: "闭源模型",
      popularity: 95,
      capability: 93,
      reasoning: 95,
      coding: 91,
      chinese: 86,
      latency: "3.1s",
      cost: "$$$",
      channels: 5,
      risk: "接近基准"
    },
    {
      name: "Gemini 最新 Flash",
      provider: "Google",
      family: "闭源模型",
      popularity: 91,
      capability: 88,
      reasoning: 86,
      coding: 85,
      chinese: 84,
      latency: "1.6s",
      cost: "$$",
      channels: 7,
      risk: "观察"
    },
    {
      name: "DeepSeek 最新推理模型",
      provider: "DeepSeek",
      family: "闭源/开源混合",
      popularity: 97,
      capability: 90,
      reasoning: 94,
      coding: 88,
      chinese: 93,
      latency: "2.4s",
      cost: "$",
      channels: 9,
      risk: "观察"
    },
    {
      name: "通义千问最新 Max",
      provider: "Alibaba",
      family: "闭源/开源混合",
      popularity: 89,
      capability: 87,
      reasoning: 86,
      coding: 89,
      chinese: 95,
      latency: "2.0s",
      cost: "$$",
      channels: 8,
      risk: "观察"
    },
    {
      name: "Kimi 最新 K 系列",
      provider: "Moonshot",
      family: "闭源模型",
      popularity: 86,
      capability: 85,
      reasoning: 84,
      coding: 87,
      chinese: 94,
      latency: "2.3s",
      cost: "$$",
      channels: 5,
      risk: "观察"
    }
  ],
  channels: [
    {
      name: "OpenAI 官方 API",
      type: "官方",
      base: "api.openai.com",
      trust: 96,
      consistency: 98,
      transparency: 95,
      stability: 94,
      price: "官方价",
      models: 12,
      flags: ["官方基准", "支持 logprobs"]
    },
    {
      name: "Anthropic 官方 API",
      type: "官方",
      base: "api.anthropic.com",
      trust: 95,
      consistency: 97,
      transparency: 94,
      stability: 93,
      price: "官方价",
      models: 8,
      flags: ["官方基准", "工具调用"]
    },
    {
      name: "ModelGate",
      type: "聚合平台",
      base: "modelgate.net",
      trust: 82,
      consistency: 78,
      transparency: 76,
      stability: 85,
      price: "多套餐",
      models: 500,
      flags: ["500+ 模型", "60+ 供应商", "待复核"]
    },
    {
      name: "GeekAI",
      type: "聚合平台",
      base: "geekai.co",
      trust: 74,
      consistency: 70,
      transparency: 66,
      stability: 78,
      price: "多套餐",
      models: 0,
      flags: ["模型页需复核", "可能需登录"]
    },
    {
      name: "302.AI",
      type: "聚合平台",
      base: "302.ai",
      trust: 80,
      consistency: 76,
      transparency: 79,
      stability: 82,
      price: "预付费",
      models: 120,
      flags: ["覆盖广", "OpenAI-compatible"]
    },
    {
      name: "AiHubMix",
      type: "聚合平台",
      base: "aihubmix.com",
      trust: 77,
      consistency: 72,
      transparency: 71,
      stability: 80,
      price: "多套餐",
      models: 80,
      flags: ["路由服务", "待复核"]
    },
    {
      name: "APIYI",
      type: "转售/中转",
      base: "apiyi.com",
      trust: 69,
      consistency: 64,
      transparency: 62,
      stability: 73,
      price: "折扣价",
      models: 60,
      flags: ["优先测试", "一致性待复核"]
    }
  ],
  comparisons: [
    {
      model: "GPT 最新旗舰模型",
      channel: "OpenAI 官方 API",
      capability: 94,
      latency: 2.8,
      context: 100,
      identity: 98,
      inputPrice: 5.0,
      outputPrice: 15.0,
      currency: "人民币 / 百万 tokens",
      priceIndex: 100,
      priceTrust: 96,
      plans: [
        { name: "官方标准价", billing: "按量计费", inputPrice: 35.0, outputPrice: 105.0, priceIndex: 100, priceTrust: 96 }
      ]
    },
    {
      model: "GPT 最新旗舰模型",
      channel: "ModelGate",
      capability: 89,
      latency: 3.6,
      context: 92,
      identity: 86,
      inputPrice: 4.6,
      outputPrice: 13.8,
      currency: "人民币 / 百万 tokens",
      priceIndex: 92,
      priceTrust: 78,
      plans: [
        { name: "标准套餐", billing: "按量计费", inputPrice: 32.2, outputPrice: 96.6, priceIndex: 92, priceTrust: 78 },
        { name: "会员折扣", billing: "月费会员 + 按量", inputPrice: 29.8, outputPrice: 89.5, priceIndex: 85, priceTrust: 72 },
        { name: "批量充值价", billing: "大额预存", inputPrice: 27.3, outputPrice: 82.0, priceIndex: 78, priceTrust: 68 }
      ]
    },
    {
      model: "GPT 最新旗舰模型",
      channel: "GeekAI",
      capability: 84,
      latency: 4.1,
      context: 78,
      identity: 72,
      inputPrice: 3.2,
      outputPrice: 9.8,
      currency: "人民币 / 百万 tokens",
      priceIndex: 65,
      priceTrust: 61,
      plans: [
        { name: "普通用户", billing: "按量计费", inputPrice: 22.4, outputPrice: 68.6, priceIndex: 65, priceTrust: 61 },
        { name: "Plus 套餐", billing: "套餐余额", inputPrice: 19.6, outputPrice: 59.8, priceIndex: 57, priceTrust: 56 }
      ]
    },
    {
      model: "GPT 最新旗舰模型",
      channel: "302.AI",
      capability: 87,
      latency: 3.4,
      context: 88,
      identity: 82,
      inputPrice: 4.2,
      outputPrice: 12.7,
      currency: "人民币 / 百万 tokens",
      priceIndex: 85,
      priceTrust: 74,
      plans: [
        { name: "标准用量", billing: "按量计费", inputPrice: 29.4, outputPrice: 88.9, priceIndex: 85, priceTrust: 74 },
        { name: "团队套餐", billing: "预付费折扣", inputPrice: 26.8, outputPrice: 81.2, priceIndex: 77, priceTrust: 70 }
      ]
    },
    {
      model: "DeepSeek 最新推理模型",
      channel: "DeepSeek 官方 API",
      capability: 90,
      latency: 2.4,
      context: 100,
      identity: 96,
      inputPrice: 0.55,
      outputPrice: 2.19,
      currency: "人民币 / 百万 tokens",
      priceIndex: 100,
      priceTrust: 94,
      plans: [
        { name: "官方标准价", billing: "按量计费", inputPrice: 3.85, outputPrice: 15.33, priceIndex: 100, priceTrust: 94 }
      ]
    },
    {
      model: "DeepSeek 最新推理模型",
      channel: "302.AI",
      capability: 88,
      latency: 2.7,
      context: 96,
      identity: 90,
      inputPrice: 0.62,
      outputPrice: 2.35,
      currency: "人民币 / 百万 tokens",
      priceIndex: 110,
      priceTrust: 81,
      plans: [
        { name: "标准用量", billing: "按量计费", inputPrice: 4.34, outputPrice: 16.45, priceIndex: 110, priceTrust: 81 },
        { name: "充值折扣", billing: "预付费折扣", inputPrice: 3.92, outputPrice: 14.7, priceIndex: 98, priceTrust: 78 }
      ]
    },
    {
      model: "DeepSeek 最新推理模型",
      channel: "ModelGate",
      capability: 86,
      latency: 3.0,
      context: 90,
      identity: 86,
      inputPrice: 0.5,
      outputPrice: 1.98,
      currency: "人民币 / 百万 tokens",
      priceIndex: 91,
      priceTrust: 76,
      plans: [
        { name: "标准套餐", billing: "按量计费", inputPrice: 3.5, outputPrice: 13.86, priceIndex: 91, priceTrust: 76 },
        { name: "高并发套餐", billing: "月费 + 低单价", inputPrice: 3.22, outputPrice: 12.75, priceIndex: 83, priceTrust: 70 }
      ]
    },
    {
      model: "DeepSeek 最新推理模型",
      channel: "APIYI",
      capability: 79,
      latency: 3.9,
      context: 72,
      identity: 68,
      inputPrice: 0.32,
      outputPrice: 1.25,
      currency: "人民币 / 百万 tokens",
      priceIndex: 58,
      priceTrust: 55,
      plans: [
        { name: "低价套餐", billing: "按量计费", inputPrice: 2.24, outputPrice: 8.75, priceIndex: 58, priceTrust: 55 },
        { name: "不限量体验", billing: "包月限速", inputPrice: 1.9, outputPrice: 7.6, priceIndex: 50, priceTrust: 46 }
      ]
    },
    {
      model: "通义千问最新 Max",
      channel: "阿里云百炼官方 API",
      capability: 87,
      latency: 2.0,
      context: 100,
      identity: 95,
      inputPrice: 1.2,
      outputPrice: 4.8,
      currency: "人民币 / 百万 tokens",
      priceIndex: 100,
      priceTrust: 92,
      plans: [
        { name: "官方标准价", billing: "按量计费", inputPrice: 8.4, outputPrice: 33.6, priceIndex: 100, priceTrust: 92 }
      ]
    },
    {
      model: "通义千问最新 Max",
      channel: "ModelGate",
      capability: 84,
      latency: 2.5,
      context: 92,
      identity: 86,
      inputPrice: 1.05,
      outputPrice: 4.2,
      currency: "人民币 / 百万 tokens",
      priceIndex: 88,
      priceTrust: 75,
      plans: [
        { name: "标准套餐", billing: "按量计费", inputPrice: 7.35, outputPrice: 29.4, priceIndex: 88, priceTrust: 75 },
        { name: "企业预存", billing: "阶梯折扣", inputPrice: 6.65, outputPrice: 26.6, priceIndex: 79, priceTrust: 72 }
      ]
    },
    {
      model: "通义千问最新 Max",
      channel: "AiHubMix",
      capability: 83,
      latency: 2.8,
      context: 88,
      identity: 82,
      inputPrice: 0.95,
      outputPrice: 3.8,
      currency: "人民币 / 百万 tokens",
      priceIndex: 79,
      priceTrust: 72,
      plans: [
        { name: "普通套餐", billing: "按量计费", inputPrice: 6.65, outputPrice: 26.6, priceIndex: 79, priceTrust: 72 },
        { name: "开发者套餐", billing: "余额包", inputPrice: 5.95, outputPrice: 23.8, priceIndex: 71, priceTrust: 66 }
      ]
    }
  ],
  probes: [
    { name: "推理行为指纹", status: "通过", score: 91, note: "推理结构和错误类型接近官方基准" },
    { name: "中文知识压力测试", status: "观察", score: 76, note: "成语、中文语境和政策边界题存在波动" },
    { name: "上下文长度探针", status: "差异较大", score: 68, note: "标称 128k，稳定表现更接近 64k" },
    { name: "工具调用格式", status: "通过", score: 88, note: "JSON schema 处理较稳定" },
    { name: "延迟分布", status: "观察", score: 74, note: "高峰期 p95 延迟约为基准两倍" }
  ],
  contacts: [
    { label: "通用联系", value: "contact@modeltrust.ai" },
    { label: "商务合作", value: "business@modeltrust.ai" },
    { label: "微信", value: "待补充" },
    { label: "Telegram", value: "待补充" },
    { label: "GitHub", value: "待补充" }
  ]
};
