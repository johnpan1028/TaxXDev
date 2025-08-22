import React, { useState } from 'react';
import { DollarSign, Globe, TrendingUp } from 'lucide-react';

export interface IncomeFormData {
  amount: string;
  currency: string;
  flowPath: string;
  incomeType: string;
}

interface IncomeFormProps {
  onSubmit: (data: IncomeFormData) => void;
  loading?: boolean;
  isLoading?: boolean;
  onReset?: () => void;
}

const currencies = [
  { code: 'USD', name: '美元', symbol: '$' },
  { code: 'EUR', name: '欧元', symbol: '€' },
  { code: 'GBP', name: '英镑', symbol: '£' },
  { code: 'JPY', name: '日元', symbol: '¥' },
  { code: 'CNY', name: '人民币', symbol: '¥' },
  { code: 'HKD', name: '港币', symbol: 'HK$' },
  { code: 'SGD', name: '新加坡元', symbol: 'S$' },
];

const flowPaths = [
  {
    id: 'direct',
    name: '直接汇款',
    description: '收入直接汇入国内银行账户',
    taxRate: '20%',
    complexity: '简单'
  },
  {
    id: 'hk_company',
    name: '香港公司',
    description: '通过香港公司收款再分配',
    taxRate: '8.25%',
    complexity: '中等'
  },
  {
    id: 'sg_company',
    name: '新加坡公司',
    description: '通过新加坡公司收款再分配',
    taxRate: '17%',
    complexity: '中等'
  },
  {
    id: 'offshore',
    name: '离岸公司',
    description: '通过离岸公司结构优化税务',
    taxRate: '0-5%',
    complexity: '复杂'
  },
];

const incomeTypes = [
  { id: 'software_sales', name: '软件销售收入' },
  { id: 'saas_subscription', name: 'SaaS订阅收入' },
  { id: 'consulting', name: '咨询服务收入' },
  { id: 'freelance', name: '自由职业收入' },
  { id: 'royalty', name: '版权/专利收入' },
  { id: 'other', name: '其他收入' },
];

export default function IncomeForm({ onSubmit, loading = false, isLoading = false, onReset }: IncomeFormProps) {
  const [formData, setFormData] = useState<IncomeFormData>({
    amount: '',
    currency: 'USD',
    flowPath: 'direct',
    incomeType: 'software_sales'
  });

  const [errors, setErrors] = useState<Partial<IncomeFormData>>({});

  const validateForm = () => {
    const newErrors: Partial<IncomeFormData> = {};
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = '请输入有效的收入金额';
    }
    
    if (!formData.currency) {
      newErrors.currency = '请选择币种';
    }
    
    if (!formData.flowPath) {
      newErrors.flowPath = '请选择资金流路径';
    }
    
    if (!formData.incomeType) {
      newErrors.incomeType = '请选择收入类型';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleReset = () => {
    setFormData({
      amount: '',
      currency: 'USD',
      flowPath: 'direct',
      incomeType: 'software_sales'
    });
    setErrors({});
    if (onReset) {
      onReset();
    }
  };

  const handleInputChange = (field: keyof IncomeFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const selectedCurrency = currencies.find(c => c.code === formData.currency);
  const selectedFlowPath = flowPaths.find(p => p.id === formData.flowPath);

  return (
    <div className="financial-card p-8">
      <h2 className="text-responsive-lg font-semibold text-gray-900 mb-6">收入信息输入</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 收入类型选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <TrendingUp className="inline h-4 w-4 mr-1" />
            收入类型
          </label>
          <select
            value={formData.incomeType}
            onChange={(e) => handleInputChange('incomeType', e.target.value)}
            className="input-field"
          >
          {incomeTypes.map(type => (
            <option key={type.id} value={type.id}>{type.name}</option>
          ))}
        </select>
        {errors.incomeType && (
          <p className="mt-1 text-sm text-red-600">{errors.incomeType}</p>
        )}
      </div>

      {/* 收入金额和币种 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="inline h-4 w-4 mr-1" />
            收入金额
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => handleInputChange('amount', e.target.value)}
              placeholder="请输入收入金额"
              className="input-field pr-12"
              min="0"
              step="0.01"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 text-sm">{selectedCurrency?.symbol}</span>
            </div>
          </div>
          {errors.amount && (
            <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Globe className="inline h-4 w-4 mr-1" />
            币种
          </label>
          <select
            value={formData.currency}
            onChange={(e) => handleInputChange('currency', e.target.value)}
            className="input-field"
          >
            {currencies.map(currency => (
              <option key={currency.code} value={currency.code}>
                {currency.symbol} {currency.name} ({currency.code})
              </option>
            ))}
          </select>
          {errors.currency && (
            <p className="mt-1 text-sm text-red-600">{errors.currency}</p>
          )}
        </div>
      </div>

      {/* 资金流路径选择 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          资金流路径选择
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flowPaths.map(path => (
            <div
              key={path.id}
              className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                formData.flowPath === path.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleInputChange('flowPath', path.id)}
            >
              <input
                type="radio"
                name="flowPath"
                value={path.id}
                checked={formData.flowPath === path.id}
                onChange={(e) => handleInputChange('flowPath', e.target.value)}
                className="absolute top-4 right-4"
              />
              <div className="pr-8">
                <h3 className="font-semibold text-gray-900 mb-1">{path.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{path.description}</p>
                <div className="flex justify-between text-xs">
                  <span className="text-green-600 font-medium">税率: {path.taxRate}</span>
                  <span className="text-gray-500">复杂度: {path.complexity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {errors.flowPath && (
          <p className="mt-1 text-sm text-red-600">{errors.flowPath}</p>
        )}
      </div>

      {/* 选择的路径信息预览 */}
      {selectedFlowPath && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">已选择路径：{selectedFlowPath.name}</h4>
          <p className="text-sm text-blue-700 mb-2">{selectedFlowPath.description}</p>
          <div className="flex justify-between text-sm">
            <span className="text-blue-600">预估税率：{selectedFlowPath.taxRate}</span>
            <span className="text-blue-600">操作复杂度：{selectedFlowPath.complexity}</span>
          </div>
        </div>
      )}

      {/* 提交按钮 */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 btn-secondary"
          disabled={loading || isLoading}
        >
          重置
        </button>
        <button
          type="submit"
          disabled={loading || isLoading}
          className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {(loading || isLoading) ? (
            <>
              <div className="loading-spinner mr-2"></div>
              计算中...
            </>
          ) : (
            '开始计算税费'
          )}
        </button>
      </div>
      </form>
    </div>
  );
}