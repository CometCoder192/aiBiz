const generateBtn = document.getElementById('generateBtn');
const reportDiv = document.getElementById('report');
const loadingDiv = document.getElementById('loading');

// Render a section with a title
function renderSection(title, content) {
  if (!content) return '';
  return `<div class="card"><h2>${title}</h2><pre>${content}</pre></div>`;
}

// Recursively find main data in nested objects (case-insensitive)
function findDeepData(obj) {
  if (!obj || typeof obj !== 'object') return null;

  const keys = ['insight', 'insights', 'roadmap', 'strategies', 'abtestideas', 'analysis'];

  for (const k of Object.keys(obj)) {
    if (keys.includes(k.toLowerCase())) {
      return obj;
    }
  }

  for (const key in obj) {
    if (typeof obj[key] === 'object') {
      const result = findDeepData(obj[key]);
      if (result) return result;
    }
  }
  return null;
}

// Extract readable strings from JSON
function extractReadableData(obj) {
  if (!obj) return {};

  // Insights
  const insights = (obj.Insight || obj.Insights)?.map(ins => {
    let result = '';
    if (ins.Intro) result += `Intro: ${ins.Intro}\n\n`;
    if (ins.StandOut) result += `StandOut: ${ins.StandOut}\n\n`;
    if (ins.approach) result += `Approach: ${ins.approach}\n\n`;
    return result.trim();
  }).join('\n\n') || '';

  // Road Map
  const roadmap = (obj.RoadMap || obj.Roadmap)?.map(phase => {
    let result = `Phase: ${phase.phase || phase.Stage || ''} (${phase.timeline || ''})\n`;
    if (phase.milestones) {
      phase.milestones.forEach(m => {
        result += `  - ${m.task || ''} [${m.status || ''}]\n`;
      });
    } else if (phase.Activities) {
      phase.Activities.forEach(act => {
        result += `  - ${act}\n`;
      });
    }
    return result.trim();
  }).join('\n\n') || '';

  // Strategies
  let strategies = '';
  const strObj = obj.Strategies || obj.strategies;
  if (strObj) {
    strategies += `Business Idea:\n${strObj.BusinessIdea || ''}\n\n`;
    if (strObj.MarketingStrategies) {
      const ms = strObj.MarketingStrategies;
      if (ms.DigitalMarketing) strategies += `Digital Marketing:\n- ${ms.DigitalMarketing.join('\n- ')}\n\n`;
      if (ms.OfflineMarketing) strategies += `Offline Marketing:\n- ${ms.OfflineMarketing.join('\n- ')}\n\n`;
      if (ms.CreativeDifferentiation) strategies += `Creative Differentiation:\n- ${ms.CreativeDifferentiation.join('\n- ')}\n\n`;
    }
  }

  // AB Test Ideas
  let abTests = '';
  const abObj = obj.ABtestIdeas || obj.abtestideas;
  if (abObj) {
    abTests = abObj.flatMap(a => a.ABTesting || []).map(test => {
      let groups = (test.TestGroups || []).map(g =>
        `Variant ${g.Variant}:\n  Creative: ${g.CreativeApproach || ''}\n  Channel: ${g.MarketingChannel || ''}\n  Hypothesis: ${g.Hypothesis || ''}\n  Metrics: ${(g.MetricsToTrack || []).join(', ')}`
      ).join('\n\n');
      return `Test Objective: ${test.TestObjective || ''}\n${groups}\nExpected Outcome: ${test.ExpectedOutcome || ''}`;
    }).join('\n\n');
  }

  // Analysis
  let analysis = '';
  const anObj = obj.analysis || obj.Anaysis || obj.Anaysis;
  if (anObj?.PredictiveAnalysis) {
    const pa = anObj.PredictiveAnalysis;
    analysis += `Objective: ${pa.ModelConfig?.objective || ''}\nForecast Horizon: ${pa.ModelConfig?.forecast_horizon || ''}\nAlgorithms: ${(pa.ModelConfig?.algorithms || []).join(', ')}\n`;
    analysis += `Key Features: ${(pa.ModelConfig?.key_features || []).join(', ')}\n`;
  }

  return { insights, roadmap, strategies, abTests, analysis };
}

// Main button click handler
generateBtn.addEventListener('click', async () => {
  const businessIdea = document.getElementById('businessIdea').value.trim();
  if (!businessIdea) return alert("Please enter a business idea!");

  reportDiv.innerHTML = '';
  loadingDiv.style.display = 'block';

  try {
    const res = await fetch('http://localhost:3000/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessIdea })
    });

    const rawData = await res.json();
    console.log("Raw API Data:", rawData);

    const data = findDeepData(rawData);
    if (!data) {
      reportDiv.innerHTML = '<p>No data found in API response.</p>';
      return;
    }

    const readable = extractReadableData(data);

    reportDiv.innerHTML += renderSection('Insights', readable.insights);
    reportDiv.innerHTML += renderSection('Road Map', readable.roadmap);
    reportDiv.innerHTML += renderSection('Strategies', readable.strategies);
    reportDiv.innerHTML += renderSection('AB Test Ideas', readable.abTests);
    reportDiv.innerHTML += renderSection('Analysis', readable.analysis);

  } catch (err) {
    console.error(err);
    alert("Error generating report. Check console for details.");
  } finally {
    loadingDiv.style.display = 'none';
  }
});
