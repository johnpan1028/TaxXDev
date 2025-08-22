import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign } from 'lucide-react';
import IncomeForm, { IncomeFormData } from '../components/IncomeForm';
import TaxResult from '../components/TaxResult';
import FlowChart from '../components/FlowChart';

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

export default function Calculate() {
  const [calculationData, setCalculationData] = useState<CalculationData | null>(null);
  const [taxBreakdown, setTaxBreakdown] = useState<TaxBreakdown | null>(null);
  const [flowNodes, setFlowNodes] = useState<FlowNode[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);


  
  const handleFormSubmit = async (data: IncomeFormData) => {
    try {
      setIsCalculating(true);
      
      // 转换数据类型
      const calculationData: CalculationData = {
        ...data,
        amount: parseFloat(data.amount)
      };
      
      const response = await fetch('/api/tax/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(calculationData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Calculation failed');
      }
      
      setCalculationData(calculationData);
      setTaxBreakdown(result.data.taxBreakdown);
      setFlowNodes(result.data.flowNodes);
    } catch (error) {
      console.error('Tax calculation error:', error);
      alert('计算失败，请稍后重试');
    } finally {
      setIsCalculating(false);
    }
  };
  
  const handleReset = () => {
    setCalculationData(null);
    setTaxBreakdown(null);
    setFlowNodes([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            税费计算器
          </h1>
          <p className="text-lg text-gray-600">
            精确计算跨境收入的税费和资金流损耗
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 收入输入表单 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <DollarSign className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">收入信息</h2>
            </div>
            <p className="text-gray-600 mb-6">
              请输入您的收入金额、币种和资金流路径
            </p>
            <IncomeForm 
              onSubmit={handleFormSubmit} 
              isLoading={isCalculating}
              onReset={handleReset}
            />
          </div>

          {/* 计算结果 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <Calculator className="h-6 w-6 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">计算结果</h2>
            </div>
            <p className="text-gray-600 mb-6">
              税费拆解和各节点损耗分析
            </p>
            {calculationData && taxBreakdown ? (
              <TaxResult
              calculationData={calculationData}
              taxBreakdown={taxBreakdown}
              flowNodes={flowNodes}
              originalAmount={calculationData.amount}
            />
            ) : (
              <div className="text-center py-12">
                <Calculator className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">请先输入收入信息进行计算</p>
              </div>
            )}
          </div>
        </div>

        {/* 资金流图表 */}
        {calculationData && flowNodes.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-6 w-6 text-purple-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">资金流分析</h2>
            </div>
            <p className="text-gray-600 mb-6">
              可视化展示资金在各个节点的流转和损耗
            </p>
            <FlowChart 
              flowNodes={flowNodes}
              currency={calculationData.currency}
              originalAmount={calculationData.amount}
            />
          </div>
        )}
      </div>
    </div>
  );
}