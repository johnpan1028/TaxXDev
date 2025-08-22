import React from 'react';
import { Calendar, FileText, Download } from 'lucide-react';

export default function History() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-responsive-xl font-bold text-gray-900 mb-2">计算历史</h1>
          <p className="text-gray-600">查看您的税费计算历史记录</p>
        </div>
        
        {/* 操作栏 */}
        <div className="financial-card p-4 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <h2 className="text-responsive-lg font-semibold text-gray-900">历史记录</h2>
              <span className="text-sm text-gray-500">共 0 条记录</span>
            </div>
            <button className="btn-primary">
              <Download className="mr-2 h-4 w-4" />
              导出记录
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">历史记录</h2>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                导出记录
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              <div className="text-center py-8 text-gray-500">
                <p>暂无计算历史记录</p>
                <p className="text-sm mt-2">开始使用税费计算器来创建您的第一条记录</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}