/**
 * Tax calculation API routes
 * Handle tax calculations for different income types and fund flow paths
 */
import { Router, type Request, type Response } from 'express';

const router = Router();

// Tax rates configuration (V1 MVP uses static rates)
const TAX_RATES = {
  personal: {
    direct: 0.20, // 20% personal income tax for direct remittance
    hongkong: 0.165, // 16.5% Hong Kong corporate tax
    singapore: 0.17, // 17% Singapore corporate tax
    offshore: 0.0 // 0% offshore company tax
  },
  withholding: {
    direct: 0.10, // 10% withholding tax for direct remittance
    hongkong: 0.05, // 5% withholding tax via Hong Kong
    singapore: 0.05, // 5% withholding tax via Singapore
    offshore: 0.0 // 0% withholding tax for offshore
  },
  transfer: {
    direct: 0.015, // 1.5% transfer fee for direct remittance
    hongkong: 0.01, // 1% transfer fee via Hong Kong
    singapore: 0.01, // 1% transfer fee via Singapore
    offshore: 0.02 // 2% transfer fee for offshore
  },
  exchange: {
    direct: 0.01, // 1% exchange rate loss
    hongkong: 0.008, // 0.8% exchange rate loss
    singapore: 0.008, // 0.8% exchange rate loss
    offshore: 0.012 // 1.2% exchange rate loss
  }
};

// Exchange rates (simplified for V1 MVP)
const EXCHANGE_RATES = {
  USD: 1.0,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110.0,
  CNY: 6.45,
  HKD: 7.8,
  SGD: 1.35
};

interface CalculationRequest {
  amount: number;
  currency: string;
  flowPath: string;
  incomeType: string;
}

interface TaxBreakdown {
  personalTax: number;
  corporateTax: number;
  withholdingTax: number;
  transferFee: number;
  exchangeFee: number;
  total: number;
}

interface FlowNode {
  id: string;
  name: string;
  amount: number;
  loss: number;
  lossPercentage: number;
  description: string;
}

/**
 * Calculate tax for given parameters
 * POST /api/tax/calculate
 */
router.post('/calculate', async (req: Request, res: Response): Promise<void> => {
  try {
    const { amount, currency, flowPath, incomeType }: CalculationRequest = req.body;

    // Validate input
    if (!amount || !currency || !flowPath || !incomeType) {
      res.status(400).json({
        success: false,
        error: 'Missing required parameters: amount, currency, flowPath, incomeType'
      });
      return;
    }

    if (amount <= 0) {
      res.status(400).json({
        success: false,
        error: 'Amount must be greater than 0'
      });
      return;
    }

    // Convert to USD for calculation
    const exchangeRate = EXCHANGE_RATES[currency as keyof typeof EXCHANGE_RATES];
    if (!exchangeRate) {
      res.status(400).json({
        success: false,
        error: 'Unsupported currency'
      });
      return;
    }

    const amountInUSD = currency === 'USD' ? amount : amount / exchangeRate;
    
    // Calculate taxes and fees based on flow path
    const personalTaxRate = TAX_RATES.personal[flowPath as keyof typeof TAX_RATES.personal] || 0;
    const withholdingTaxRate = TAX_RATES.withholding[flowPath as keyof typeof TAX_RATES.withholding] || 0;
    const transferFeeRate = TAX_RATES.transfer[flowPath as keyof typeof TAX_RATES.transfer] || 0;
    const exchangeFeeRate = TAX_RATES.exchange[flowPath as keyof typeof TAX_RATES.exchange] || 0;

    // Calculate step by step
    let currentAmount = amountInUSD;
    const flowNodes: FlowNode[] = [];
    
    // Initial amount
    flowNodes.push({
      id: 'initial',
      name: '原始收入',
      amount: currentAmount,
      loss: 0,
      lossPercentage: 0,
      description: `${incomeType}收入`
    });

    // Withholding tax (if applicable)
    if (withholdingTaxRate > 0) {
      const withholdingTax = currentAmount * withholdingTaxRate;
      currentAmount -= withholdingTax;
      flowNodes.push({
        id: 'withholding',
        name: '预扣税',
        amount: currentAmount,
        loss: withholdingTax,
        lossPercentage: (withholdingTax / amountInUSD) * 100,
        description: `${(withholdingTaxRate * 100).toFixed(1)}% 预扣税`
      });
    }

    // Personal/Corporate tax
    if (personalTaxRate > 0) {
      const personalTax = currentAmount * personalTaxRate;
      currentAmount -= personalTax;
      const taxType = flowPath === 'direct' ? '个人所得税' : '企业所得税';
      flowNodes.push({
        id: 'income_tax',
        name: taxType,
        amount: currentAmount,
        loss: personalTax,
        lossPercentage: (personalTax / amountInUSD) * 100,
        description: `${(personalTaxRate * 100).toFixed(1)}% ${taxType}`
      });
    }

    // Transfer fee
    if (transferFeeRate > 0) {
      const transferFee = currentAmount * transferFeeRate;
      currentAmount -= transferFee;
      flowNodes.push({
        id: 'transfer',
        name: '转账手续费',
        amount: currentAmount,
        loss: transferFee,
        lossPercentage: (transferFee / amountInUSD) * 100,
        description: `${(transferFeeRate * 100).toFixed(1)}% 银行转账费用`
      });
    }

    // Exchange rate loss
    if (exchangeFeeRate > 0) {
      const exchangeFee = currentAmount * exchangeFeeRate;
      currentAmount -= exchangeFee;
      flowNodes.push({
        id: 'exchange',
        name: '汇率损失',
        amount: currentAmount,
        loss: exchangeFee,
        lossPercentage: (exchangeFee / amountInUSD) * 100,
        description: `${(exchangeFeeRate * 100).toFixed(1)}% 汇率波动损失`
      });
    }

    // Convert back to original currency
    const finalAmountInOriginalCurrency = currency === 'USD' ? currentAmount : currentAmount * exchangeRate;
    
    // Update final amounts in original currency
    flowNodes.forEach(node => {
      if (currency !== 'USD') {
        node.amount = node.amount * exchangeRate;
        node.loss = node.loss * exchangeRate;
      }
    });

    // Calculate tax breakdown
    const taxBreakdown: TaxBreakdown = {
      personalTax: (amountInUSD * personalTaxRate) * (currency === 'USD' ? 1 : exchangeRate),
      corporateTax: flowPath !== 'direct' ? (amountInUSD * personalTaxRate) * (currency === 'USD' ? 1 : exchangeRate) : 0,
      withholdingTax: (amountInUSD * withholdingTaxRate) * (currency === 'USD' ? 1 : exchangeRate),
      transferFee: (amountInUSD * transferFeeRate) * (currency === 'USD' ? 1 : exchangeRate),
      exchangeFee: (amountInUSD * exchangeFeeRate) * (currency === 'USD' ? 1 : exchangeRate),
      total: (amount - finalAmountInOriginalCurrency)
    };

    // Adjust corporate vs personal tax
    if (flowPath !== 'direct') {
      taxBreakdown.corporateTax = taxBreakdown.personalTax;
      taxBreakdown.personalTax = 0;
    }

    res.json({
      success: true,
      data: {
        calculationData: {
          amount,
          currency,
          flowPath,
          incomeType
        },
        taxBreakdown,
        flowNodes,
        summary: {
          originalAmount: amount,
          finalAmount: finalAmountInOriginalCurrency,
          totalLoss: amount - finalAmountInOriginalCurrency,
          lossPercentage: ((amount - finalAmountInOriginalCurrency) / amount) * 100
        }
      }
    });

  } catch (error) {
    console.error('Tax calculation error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error during tax calculation'
    });
  }
});

/**
 * Get available tax rates and configurations
 * GET /api/tax/rates
 */
router.get('/rates', async (req: Request, res: Response): Promise<void> => {
  try {
    res.json({
      success: true,
      data: {
        taxRates: TAX_RATES,
        exchangeRates: EXCHANGE_RATES,
        supportedCurrencies: Object.keys(EXCHANGE_RATES),
        supportedFlowPaths: Object.keys(TAX_RATES.personal)
      }
    });
  } catch (error) {
    console.error('Get rates error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;