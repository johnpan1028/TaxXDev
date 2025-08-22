import React from 'react';
import { Brain, TrendingUp, AlertTriangle, Target, CheckCircle } from 'lucide-react';

export default function AIAdvice() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-responsive-xl font-bold text-gray-900 mb-2">AI税务建议</h1>
          <p className="text-gray-600">基于您的收入情况，获取个性化的税务优化建议</p>
        </div>
        
        {/* AI建议卡片 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* 税务规划建议 */}
          <div className="financial-card p-6">
            <h2 className="text-responsive-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Brain className="mr-2 h-6 w-6 text-purple-600" />
              智能税务规划
            </h2>
            <p className="text-gray-600">AI分析的最优税务筹划方案将在这里显示</p>
          </div>
          
          {/* 最优路径推荐 */}
          <div className="financial-card p-6">
            <h2 className="text-responsive-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="mr-2 h-6 w-6 text-green-600" />
              最优路径推荐
            </h2>
            <p className="text-gray-600">详细的税务筹划建议和优化方案</p>
          </div>
        </div>
        
        {/* 风险提示 */}
        <div className="financial-card p-6 mb-8">
          <h2 className="text-responsive-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="mr-2 h-6 w-6 text-red-600" />
            风险提示
          </h2>
          <p className="text-gray-600">合规风险和注意事项提醒</p>
        </div>
        
        {/* 个性化建议 */}
        <div className="financial-card p-6">
          <h2 className="text-responsive-lg font-semibold text-gray-900 mb-6 flex items-center">
            <Target className="mr-2 h-6 w-6 text-blue-600" />
            个性化建议
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="metric-card bg-gradient-to-br from-blue-50 to-blue-100">
              <h4 className="font-semibold text-blue-900 mb-2">收入结构优化</h4>
              <p className="text-blue-800 text-sm mb-3">
                建议将部分收入转换为股权收益，可享受更低的税率优惠。
              </p>
              <div className="flex items-center text-blue-600 text-sm">
                <CheckCircle className="mr-1 h-4 w-4" />
                预计节税：15-25%
              </div>
            </div>
            
            <div className="metric-card bg-gradient-to-br from-green-50 to-green-100">
              <h4 className="font-semibold text-green-900 mb-2">时间规划</h4>
              <p className="text-green-800 text-sm mb-3">
                合理安排收入确认时间，利用税率差异实现税务优化。
              </p>
              <div className="flex items-center text-green-600 text-sm">
                <CheckCircle className="mr-1 h-4 w-4" />
                预计节税：8-15%
              </div>
            </div>
            
            <div className="metric-card bg-gradient-to-br from-purple-50 to-purple-100">
              <h4 className="font-semibold text-purple-900 mb-2">地区选择</h4>
              <p className="text-purple-800 text-sm mb-3">
                考虑在税收优惠地区设立公司，享受更优惠的税收政策。
              </p>
              <div className="flex items-center text-purple-600 text-sm">
                <CheckCircle className="mr-1 h-4 w-4" />
                预计节税：20-35%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}