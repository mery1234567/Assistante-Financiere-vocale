import { NextRequest, NextResponse } from 'next/server';

/**
 * Mock AI logic for financial advice
 * In production, this would integrate with OpenAI API or another LLM service
 * Returns a JSON object with text and voice fields (identical content)
 */
function generateFinancialAdvice(userInput: string, financialData: any): { text: string; voice: string } {
  const input = userInput.toLowerCase();
  let responseText = '';
  
  // Budget-related queries
  if (input.includes('budget') || input.includes('spending')) {
    const { budget = 0, spending = 0 } = financialData;
    const remaining = budget - spending;
    const percentage = budget > 0 ? (spending / budget) * 100 : 0;
    
    if (percentage > 90) {
      responseText = `You've used ${percentage.toFixed(1)}% of your budget. You're very close to your limit. Consider cutting back on non-essential expenses this month.`;
    } else if (percentage > 70) {
      responseText = `You've used ${percentage.toFixed(1)}% of your budget. You're doing well, but be mindful of your remaining $${remaining.toFixed(2)}.`;
    } else {
      responseText = `Great job! You've only used ${percentage.toFixed(1)}% of your budget. You have $${remaining.toFixed(2)} remaining. Keep up the good financial discipline!`;
    }
  }
  // Salary-related queries
  else if (input.includes('salary') || input.includes('income')) {
    const { salary = 0 } = financialData;
    responseText = `Your current salary is $${salary.toFixed(2)} per month. Based on the 50/30/20 rule, consider allocating 50% for needs, 30% for wants, and 20% for savings and debt repayment.`;
  }
  // Savings advice
  else if (input.includes('save') || input.includes('saving')) {
    const { salary = 0, spending = 0 } = financialData;
    const savings = salary - spending;
    const savingsRate = salary > 0 ? (savings / salary) * 100 : 0;
    
    if (savingsRate < 10) {
      responseText = `Your current savings rate is ${savingsRate.toFixed(1)}%. I recommend aiming for at least 20% of your income. Consider creating a detailed budget to identify areas where you can cut expenses.`;
    } else if (savingsRate < 20) {
      responseText = `You're saving ${savingsRate.toFixed(1)}% of your income, which is good! Try to increase it to 20% or more for better financial security.`;
    } else {
      responseText = `Excellent! You're saving ${savingsRate.toFixed(1)}% of your income. This is a strong savings rate that will help you build wealth over time.`;
    }
  }
  // Investment advice
  else if (input.includes('invest') || input.includes('investment')) {
    responseText = `For investments, I recommend starting with an emergency fund of 3-6 months of expenses. Then consider low-cost index funds for long-term growth. Always diversify your portfolio and invest according to your risk tolerance.`;
  }
  // Debt-related queries
  else if (input.includes('debt') || input.includes('loan')) {
    responseText = `If you have debt, prioritize paying off high-interest debt first (like credit cards). Consider the debt avalanche method (highest interest first) or debt snowball method (smallest balance first) based on what motivates you.`;
  }
  // General financial advice
  else if (input.includes('advice') || input.includes('help') || input.includes('tip')) {
    responseText = `Here are some key financial tips: 1) Build an emergency fund, 2) Create and stick to a budget, 3) Pay off high-interest debt, 4) Start investing early, 5) Review your finances regularly. Would you like more specific advice on any of these areas?`;
  }
  // Default response
  else {
    responseText = `I understand you're asking about "${userInput}". I can help you with budgeting, spending analysis, savings strategies, investments, and debt management. Could you be more specific about what financial topic you'd like advice on?`;
  }
  
  // Return JSON object with identical text and voice fields
  return {
    text: responseText,
    voice: responseText
  };
}

/**
 * POST /api/llm
 * Receives user input and financial data, returns AI-generated financial advice
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, financialData } = body;
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }
    
    // Generate financial advice using mock AI logic
    const advice = generateFinancialAdvice(message, financialData || {});
    
    // Return JSON response with text and voice fields
    return NextResponse.json(advice);
  } catch (error) {
    console.error('Error in LLM API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}


