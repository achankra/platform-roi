// Simple client-side i18n helper with English and Chinese translations
(function () {
  const translations = {
    en: {
      title: 'Platform Engineering ROI Calculator',
      subtitle: 'Calculate the return on investment for platform engineering initiatives using proven methodologies, irrespective of your AI maturity, and real-world data from the Effective Platform Engineering framework.',
      'methodology.link1': 'Effective Platform Engineering',
      'methodology.link2': 'Model Description',
      'methodology.link3': 'Read the whitepaper',
      'lang.selectLabel': 'Language',

      'config.heading': 'Configuration',
      'label.teamSize': 'Engineering Team Size',
      'help.teamSize': 'Number of engineers on your team',
      'label.avgSalary': 'Average Engineer Salary (USD)',
      'help.avgSalary': 'Annual salary including benefits',
      'label.toilHours': 'Weekly Toil Hours',
      'help.toilHours': 'Hours per week spent on manual ops work',
      'label.currentAI': 'Current AI Usage',
      'help.currentAI': 'Current level of AI tool adoption',
      'option.currentAI.none': 'None',
      'option.currentAI.basic': 'Basic (GitHub Copilot)',
      'option.currentAI.advanced': 'Advanced (Cursor, Windsurf)',
      'option.currentAI.expert': 'Expert (AI-native workflow)',

      'label.aiReadiness': 'Team AI Readiness',
      'help.aiReadiness': "Team's ability to adopt new AI tools",
      'option.aiReadiness.low': 'Low',
      'option.aiReadiness.intermediate': 'Intermediate',
      'option.aiReadiness.high': 'High',
      'option.aiReadiness.expert': 'Expert',

      'label.deployFreq': 'Deployment Frequency',
      'help.deployFreq': 'Current deployment cadence',
      'option.deployFreq.monthly': 'Monthly',
      'option.deployFreq.weekly': 'Weekly',
      'option.deployFreq.daily': 'Daily',

      'label.industry': 'Industry',
      'help.industry': 'Industry affects compliance requirements',
      'option.industry.general': 'General Technology',
      'option.industry.financial': 'Financial Services',
      'option.industry.healthcare': 'Healthcare',
      'option.industry.startup': 'Early Stage Startup',

      'label.techDebt': 'Technical Debt Level',
      'help.techDebt': 'Level of legacy technical debt',
      'option.techDebt.low': 'Low',
      'option.techDebt.medium': 'Medium',
      'option.techDebt.high': 'High',
      'option.techDebt.veryHigh': 'Very High',

      'label.timeHorizon': 'Analysis Period (Years)',
      'help.timeHorizon': 'Time horizon for ROI analysis',

      'charts.title': 'Visualizations',
      'charts.subtitle': 'Charts mirror the ROI dynamics in the whitepaper—cumulative ROI, cumulative investments vs. returns, and cumulative net value. They update automatically as you change inputs.',
      'chart.roiTitle': 'ROI % over Time (Cumulative)',
      'chart.investmentsTitle': 'Total Investments vs Returns (→ {horizon}-Year)',
      'chart.netValueTitle': 'Net Value Accumulation',

      'metric.annualProductivityLoss': 'Annual Productivity Loss',
      'metric.currentProductivity': 'Current Productivity',
      'metric.aiOpportunity': 'AI Opportunity',
      'metric.efficiencyGap': 'Efficiency Gap',

      'label.timeHorizonYears': '{n}-Year ROI',

      'stack.metrics.implementation': 'Implementation',
      'stack.metrics.annualBenefits': 'Annual Benefits',
      'stack.metrics.annualCosts': 'Annual Costs',
      'stack.metrics.timeToValue': 'Time to Value',
      'stack.metrics.netValue': 'Net Value',

  'ai.features.title': 'AI-Enhanced Capabilities',

      // stacks
      'stack.open-source.name': 'Open Source Foundation',
      'stack.open-source.description': 'Community-driven tools with maximum flexibility and control',
      'stack.ai-hybrid.name': 'AI-Enhanced Hybrid',
      'stack.ai-hybrid.description': 'Strategic blend of AI tools with proven open source foundation',
      'stack.ai-native.name': 'AI-Native Platform',
      'stack.ai-native.description': 'Autonomous operations with AI-first architecture and decision making',

      'methodology.note': 'This calculator uses methodologies from "Effective Platform Engineering" and real implementation data. Results are estimates and should be validated through pilots.',
  'disclaimer.text': 'This ROI calculator provides estimates based on industry benchmarks. Results are directional and intended for exploratory analysis only.',
  'chart.dataset.totalInvestment': 'Total Investment',
  'chart.dataset.totalReturns': 'Total Returns'
    },
    zh: {
      title: '平台工程投资回报率 (ROI) 计算器',
      subtitle: '使用经过验证的方法论和真实数据，估算平台工程投资的收益，适用于不同的 AI 成熟度。',
      'methodology.link1': 'Effective Platform Engineering',
      'methodology.link2': '模型说明',
      'methodology.link3': '阅读白皮书',
      'lang.selectLabel': '语言',

      'config.heading': '配置',
      'label.teamSize': '工程团队规模',
      'help.teamSize': '你的团队中工程师人数',
      'label.avgSalary': '工程师平均年薪（USD）',
      'help.avgSalary': '包含福利的年度薪资',
      'label.toilHours': '每周耗时（toil）',
      'help.toilHours': '每周用于手动运维工作的小时数',
      'label.currentAI': '当前 AI 使用情况',
      'help.currentAI': '当前 AI 工具的采用水平',
      'option.currentAI.none': '无',
      'option.currentAI.basic': '基础 (GitHub Copilot)',
      'option.currentAI.advanced': '进阶 (Cursor, Windsurf)',
      'option.currentAI.expert': '专家 (AI 原生流程)',

      'label.aiReadiness': '团队 AI 就绪度',
      'help.aiReadiness': '团队采用新 AI 工具的能力',
      'option.aiReadiness.low': '低',
      'option.aiReadiness.intermediate': '中等',
      'option.aiReadiness.high': '高',
      'option.aiReadiness.expert': '专家',

      'label.deployFreq': '部署频率',
      'help.deployFreq': '当前的部署节奏',
      'option.deployFreq.monthly': '每月',
      'option.deployFreq.weekly': '每周',
      'option.deployFreq.daily': '每日',

      'label.industry': '行业',
      'help.industry': '行业会影响合规要求',
      'option.industry.general': '通用技术',
      'option.industry.financial': '金融服务',
      'option.industry.healthcare': '医疗健康',
      'option.industry.startup': '早期初创',

      'label.techDebt': '技术债务级别',
      'help.techDebt': '遗留技术债务程度',
      'option.techDebt.low': '低',
      'option.techDebt.medium': '中等',
      'option.techDebt.high': '高',
      'option.techDebt.veryHigh': '非常高',

      'label.timeHorizon': '分析期（年）',
      'help.timeHorizon': 'ROI 分析的时间范围',

      'charts.title': '可视化',
      'charts.subtitle': '图表反映 ROI 的动态——累计 ROI、累计投资与回报以及累计净值。更改输入后会自动更新。',
      'chart.roiTitle': 'ROI 百分比随时间变化（累计）',
      'chart.investmentsTitle': '累计投资与回报（→ {horizon} 年）',
      'chart.netValueTitle': '净值累计',

      'metric.annualProductivityLoss': '每年生产力损失',
      'metric.currentProductivity': '当前生产力',
      'metric.aiOpportunity': 'AI 改进机会',
      'metric.efficiencyGap': '效率差距',

      'label.timeHorizonYears': '{n} 年 ROI',

      'stack.metrics.implementation': '实施成本',
      'stack.metrics.annualBenefits': '年度收益',
      'stack.metrics.annualCosts': '年度成本',
      'stack.metrics.timeToValue': '实现价值时间',
      'stack.metrics.netValue': '净价值',

  'ai.features.title': 'AI 增强能力',

      // stacks
      'stack.open-source.name': '开源为基础',
      'stack.open-source.description': '社区驱动的工具，最大灵活性与控制力',
      'stack.ai-hybrid.name': 'AI 增强混合',
      'stack.ai-hybrid.description': '将 AI 工具与开源基础策略相结合',
      'stack.ai-native.name': 'AI 原生平台',
      'stack.ai-native.description': '以 AI 为先的架构与自治运维',

      'methodology.note': '本计算器使用来自 "Effective Platform Engineering" 的方法论与实施数据，结果为估算值，应通过试点验证。',
  'disclaimer.text': '本 ROI 计算器基于行业基准给出估算，结果仅供探索性分析。',
  'chart.dataset.totalInvestment': '累计投资',
  'chart.dataset.totalReturns': '累计回报'
    }
  };

  let currentLang = 'en';

  function mergeRemote(remote) {
    if (!remote) return;
    Object.keys(remote).forEach(lang => {
      translations[lang] = Object.assign({}, translations[lang] || {}, remote[lang] || {});
    });
  }

  // try to load shared JSON translations (non-blocking); fallback to embedded translations
  (function tryLoadShared() {
    const path = '/i18n/translations.json';
    try {
      fetch(path).then(r => {
        if (!r.ok) return null;
        return r.json();
      }).then(json => {
        if (json) mergeRemote(json);
      }).catch(() => {/* ignore */});
    } catch (e) { /* ignore */ }
  })();

  function t(key, vars) {
    let val = translations[currentLang] && translations[currentLang][key];
    if (val === undefined) {
      val = translations.en[key] || key;
    }
    if (vars) {
      Object.keys(vars).forEach(k => {
        val = val.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
      });
    }
    return val;
  }

  function applyTranslations() {
    const nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach((el) => {
      const key = el.dataset.i18n;
      if (!key) return;
      let translated = t(key);
      // Preserve special inner span for horizonLabel if present
      if (translated && translated.indexOf('{horizon}') !== -1 && el.querySelector('#horizonLabel')) {
        const horizon = document.getElementById('horizonLabel')?.textContent || '';
        const span = `<span id="horizonLabel">${horizon}</span>`;
        el.innerHTML = translated.replace('{horizon}', span);
      } else {
        // For safety, set textContent (avoid injecting HTML) unless horizon placeholder used
        el.textContent = translated;
      }
    });
    // After applying static translations, update dynamic pieces if available
    if (typeof window.updateResults === 'function') {
      try { window.updateResults(); } catch (e) { /* ignore */ }
    }
    if (typeof window.updateCharts === 'function') {
      try { window.updateCharts(); } catch (e) { /* ignore */ }
    }
  }

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    applyTranslations();
    // reflect currentLang on exposed object
    window.i18n.currentLang = currentLang;
  }

  // expose globally
  window.i18n = {
    currentLang,
    setLanguage: setLanguage,
    t: t,
    applyTranslations: applyTranslations
  };
  window.t = function(k, v) { return window.i18n.t(k, v); };
  window.i18n.currentLang = currentLang;
})();
