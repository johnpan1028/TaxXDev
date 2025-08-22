import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Brain, TrendingUp, Shield, ArrowRight, BarChart3, Globe, History, Settings } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-responsive-xl font-bold text-gray-900 mb-6">
            出海个人开发者
            <span className="text-blue-600">个税计算器</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            专为出海个人开发者设计的智能税务计算工具，帮助您优化资金流路径，
            降低税务成本，实现合规高效的全球收入管理。
          </p>
          <div className="mt-8">
            <Link
              to="/calculate"
              className="btn-primary inline-flex items-center"
            >
              <Calculator className="mr-2 h-5 w-5" />
              开始计算税费
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="financial-card p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">智能税务优化</h3>
            <p className="text-gray-600 leading-relaxed">
              基于不同资金流路径，智能计算最优税务方案，帮您合法合规地降低税务负担。
            </p>
          </div>
          
          <div className="financial-card p-8">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">可视化分析</h3>
            <p className="text-gray-600 leading-relaxed">
              直观展示资金流转过程中的各项损耗，让您清楚了解每一笔费用的去向。
            </p>
          </div>
          
          <div className="financial-card p-8">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
              <Globe className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">多币种支持</h3>
            <p className="text-gray-600 leading-relaxed">
              支持美元、欧元、英镑等主流货币，适配全球化收入场景。
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="financial-card p-8">
          <h2 className="text-responsive-lg font-semibold text-gray-900 mb-8 text-center">快速开始</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/calculate"
              className="metric-card flex flex-col items-center group"
            >
              <Calculator className="h-8 w-8 text-blue-600 mb-3 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium text-gray-900">税费计算</span>
              <span className="text-sm text-gray-600 mt-1">计算不同路径的税费</span>
            </Link>
            
            <Link
              to="/ai-advice"
              className="metric-card flex flex-col items-center group"
            >
              <Brain className="h-8 w-8 text-green-600 mb-3 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium text-gray-900">AI建议</span>
              <span className="text-sm text-gray-600 mt-1">获取智能优化建议</span>
            </Link>
            
            <Link
              to="/history"
              className="metric-card flex flex-col items-center group"
            >
              <History className="h-8 w-8 text-purple-600 mb-3 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium text-gray-900">历史记录</span>
              <span className="text-sm text-gray-600 mt-1">查看计算历史</span>
            </Link>
            
            <Link
              to="/settings"
              className="metric-card flex flex-col items-center group"
            >
              <Settings className="h-8 w-8 text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium text-gray-900">设置</span>
              <span className="text-sm text-gray-600 mt-1">个性化配置</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}