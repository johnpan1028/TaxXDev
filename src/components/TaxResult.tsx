import React from 'react';
import { TrendingDown, TrendingUp, AlertCircle, CheckCircle, Calculator, DollarSign, PieChart, BarChart3, Lightbulb } from 'lucide-react';

interface CalculationData {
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

interface TaxResultProps {
  calculationData: CalculationData;
  taxBreakdown: TaxBreakdown;
  flowNodes: FlowNode[];
  originalAmount: number;
}

const formatCurrency = (amount: number, currency: string) => {
  const currencySymbols: { [key: string]: string } = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    CNY: '¥',
    HKD: 'HK$',
    SGD: 'S$',
  };
  
  const symbol = currencySymbols[currency] || currency;
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};

const getFlowPathName = (flowPath: string) => {
  const pathNames: { [key: string]: string } = {
    direct: '直接汇款',
    hongkong: '香港公司',
    singapore: '新加坡公司',
    offshore: '离岸公司'
  };
  return pathNames[flowPath] || flowPath;
};

const getIncomeTypeName = (incomeType: string) => {
  const typeNames: { [key: string]: string } = {
    software_sales: '软件销售',
    saas_subscription: 'SaaS订阅',
    consulting: '咨询服务',
    freelance: '自由职业',
    royalty: '版权收入',
    other: '其他收入'
  };
  return typeNames[incomeType] || incomeType;
};

export default function TaxResult({ calculationData, taxBreakdown, flowNodes }: TaxResultProps) {
  const { amount, currency, flowPath, incomeType } = calculationData;
  const finalAmount = flowNodes[flowNodes.length - 1]?.amount || 0;
  const totalLoss = amount - finalAmount;
  const lossPercentage = (totalLoss / amount) * 100;

  const getOptimizationSuggestions = (flowPath: string, breakdown: TaxBreakdown, amount: number) => {
    const suggestions: string[] = [];
    
    if (flowPath === 'direct') {
      suggestions.push('考虑通过香港或新加坡公司进行收款，可能减少税负');
      if (breakdown.withholdingTax > 0) {
        suggestions.push('直接汇款存在预扣税，建议考虑其他资金路径');
      }
    }
    
    if (breakdown.exchangeFee / amount > 0.005) {
      suggestions.push('汇率损失较高，建议选择合适的汇款时机或使用汇率锁定服务');
    }
    
    if (breakdown.transferFee / amount > 0.01) {
      suggestions.push('转账手续费较高，可考虑批量汇款或选择费率更低的银行');
    }
    
    if (breakdown.personalTax / amount > 0.15) {
      suggestions.push('个人所得税负担较重，建议咨询税务专家制定合理的税务规划');
    }
    
    if (suggestions.length === 0) {
      suggestions.push('当前资金路径相对优化，建议定期关注税务政策变化');
    }
    
    return suggestions;
  };
  return (
    <div className="space-y-6">
      {/* 概览卡片 */}
      <div className="financial-card p-6">
        <h2 className="text-responsive-lg font-semibold text-gray-900 mb-6 flex items-center">
          <Calculator className="mr-2 h-6 w-6 text-blue-600" />
          计算结果概览
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="metric-card bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">原始收入</p>
                <p className="text-2xl font-bold text-blue-900">{formatCurrency(amount, currency)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="metric-card bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">实际到手</p>
                <p className="text-2xl font-bold text-green-900">{formatCurrency(finalAmount, currency)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </div>
          
          <div className="metric-card bg-gradient-to-br from-red-50 to-red-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 font-medium">总损耗</p>
                <p className="text-2xl font-bold text-red-900">{formatCurrency(totalLoss, currency)}</p>
                <p className="text-xs text-red-600">({lossPercentage.toFixed(2)}%)</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-red-50 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">总损耗</span>
            <span className="font-semibold text-red-600">
              {formatCurrency(totalLoss, currency)} ({lossPercentage.toFixed(1)}%)
            </span>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">收入类型：</span>
            <span className="font-medium">{getIncomeTypeName(incomeType)}</span>
          </div>
          <div>
            <span className="text-gray-600">资金路径：</span>
            <span className="font-medium">{getFlowPathName(flowPath)}</span>
          </div>
        </div>
      </div>

      {/* 详细税费拆解 */}
      <div className="financial-card p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <PieChart className="mr-2 h-5 w-5 text-purple-600" />
          税费详细拆解
        </h3>
        <div className="space-y-3">
          {taxBreakdown.personalTax > 0 && (
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">个人所得税</div>
                <div className="text-sm text-gray-600">{((taxBreakdown.personalTax / amount) * 100).toFixed(1)}%</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  {formatCurrency(taxBreakdown.personalTax, currency)}
                </div>
              </div>
            </div>
          )}
          
          {taxBreakdown.corporateTax > 0 && (
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">企业所得税</div>
                <div className="text-sm text-gray-600">{((taxBreakdown.corporateTax / amount) * 100).toFixed(1)}%</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  {formatCurrency(taxBreakdown.corporateTax, currency)}
                </div>
              </div>
            </div>
          )}
          
          {taxBreakdown.withholdingTax > 0 && (
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">预扣税</div>
                <div className="text-sm text-gray-600">{((taxBreakdown.withholdingTax / amount) * 100).toFixed(1)}%</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  {formatCurrency(taxBreakdown.withholdingTax, currency)}
                </div>
              </div>
            </div>
          )}
          
          {taxBreakdown.transferFee > 0 && (
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">转账手续费</div>
                <div className="text-sm text-gray-600">{((taxBreakdown.transferFee / amount) * 100).toFixed(1)}%</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  {formatCurrency(taxBreakdown.transferFee, currency)}
                </div>
              </div>
            </div>
          )}
          
          {taxBreakdown.exchangeFee > 0 && (
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">汇率损失</div>
                <div className="text-sm text-gray-600">{((taxBreakdown.exchangeFee / amount) * 100).toFixed(1)}%</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">
                  {formatCurrency(taxBreakdown.exchangeFee, currency)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 资金流节点分析 */}
      <div className="financial-card p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <BarChart3 className="mr-2 h-5 w-5 text-indigo-600" />
          资金流节点分析
        </h3>
        <div className="space-y-4">
          {flowNodes.map((node, index) => (
            <div key={node.id} className="relative">
              {/* 连接线 */}
              {index < flowNodes.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-300"></div>
              )}
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    node.loss > 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    <span className="font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{node.name}</h4>
                    <div className="text-right">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(node.amount, currency)}
                      </span>
                      {node.loss > 0 && (
                        <span className="text-sm text-red-600 ml-2">
                          (-{formatCurrency(node.loss, currency)})
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">{node.description}</p>
                  
                  {node.loss > 0 && (
                    <div className="flex items-center text-sm">
                      <AlertCircle className="h-4 w-4 text-red-500 mr-1" />
                      <span className="text-red-600">
                        损耗率：{node.lossPercentage.toFixed(2)}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 优化建议 */}
      <div className="financial-card p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Lightbulb className="mr-2 h-5 w-5 text-yellow-600" />
          优化建议
        </h3>
        <div className="space-y-3">
          {getOptimizationSuggestions(flowPath, taxBreakdown, amount).map((suggestion, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-800">{suggestion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}