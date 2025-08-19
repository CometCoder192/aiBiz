import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateInsights(businessIdea) {
  const prompt = `Generate detailed insights for the following business idea:\n\n"${businessIdea}"`;
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  return response.choices[0].message.content;
}

async function generateRoadmap(insights) {
  const prompt = `Based on the following insights, create a detailed roadmap with phases and milestones:\n\n${insights}`;
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  return response.choices[0].message.content;
}

async function generateStrategy(roadmap) {
  const prompt = `Based on the roadmap below, create a business strategy including marketing, differentiation, and growth:\n\n${roadmap}`;
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  return response.choices[0].message.content;
}

async function generateABTestAndAnalysis(strategy) {
  const prompt = `Based on the following strategy, generate AB test ideas and predictive analysis for success:\n\n${strategy}`;
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  return response.choices[0].message.content;
}

// Main function chaining everything
export async function generateBusinessPlan(businessIdea) {
  const insights = await generateInsights(businessIdea);
  const roadmap = await generateRoadmap(insights);
  const strategy = await generateStrategy(roadmap);
  const abAndAnalysis = await generateABTestAndAnalysis(strategy);

  return {
    Insight: insights,
    RoadMap: roadmap,
    Strategies: strategy,
    ABtestIdeas: abAndAnalysis
  };
}

// Example usage
(async () => {
  const result = await generateBusinessPlan("AI-powered e-bike with assistive balancing technology");
  console.log(JSON.stringify(result, null, 2));
})();