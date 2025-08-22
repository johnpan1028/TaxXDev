import React from 'react';
import { User, Globe, Bell, Shield, HelpCircle } from 'lucide-react';

export default function Settings() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-responsive-xl font-bold text-gray-900 mb-2">设置</h1>
          <p className="text-gray-600">管理您的账户设置和偏好</p>
        </div>
        
        {/* 个人信息 */}
        <div className="financial-card mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-responsive-lg font-semibold text-gray-900 flex items-center">
              <User className="mr-2 h-5 w-5 text-blue-600" />
              个人信息
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  姓名
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="请输入您的姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  邮箱
                </label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="请输入您的邮箱"
                />
              </div>
            </div>
          </div>
        </div>
        {/* 语言和地区 */}
        <div className="financial-card mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-responsive-lg font-semibold text-gray-900 flex items-center">
              <Globe className="mr-2 h-5 w-5 text-green-600" />
              语言和地区
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  语言
                </label>
                <select className="input-field">
                  <option value="zh-CN">简体中文</option>
                  <option value="en-US">English</option>
                  <option value="ja-JP">日本語</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  时区
                </label>
                <select className="input-field">
                  <option value="Asia/Shanghai">北京时间 (UTC+8)</option>
                  <option value="America/New_York">纽约时间 (UTC-5)</option>
                  <option value="Europe/London">伦敦时间 (UTC+0)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        {/* 通知设置 */}
        <div className="financial-card mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-responsive-lg font-semibold text-gray-900 flex items-center">
              <Bell className="mr-2 h-5 w-5 text-yellow-600" />
              通知设置
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                <span className="text-gray-700">邮件通知</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                <span className="text-gray-700">税率更新提醒</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                <span className="text-gray-700">系统维护通知</span>
              </label>
            </div>
          </div>
        </div>
        {/* 隐私和安全 */}
        <div className="financial-card mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-responsive-lg font-semibold text-gray-900 flex items-center">
              <Shield className="mr-2 h-5 w-5 text-red-600" />
              隐私和安全
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors border border-gray-200">
                修改密码
              </button>
              <button className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-md transition-colors border border-gray-200">
                数据导出
              </button>
              <button className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-md transition-colors border border-red-200">
                删除账户
              </button>
            </div>
          </div>
        </div>
        {/* 帮助和支持 */}
        <div className="financial-card mb-6">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-responsive-lg font-semibold text-gray-900 flex items-center">
              <HelpCircle className="mr-2 h-5 w-5 text-purple-600" />
              帮助和支持
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="block font-medium text-gray-900">使用指南</span>
                <span className="text-sm text-gray-600">了解如何使用税费计算器</span>
              </button>
              <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="block font-medium text-gray-900">常见问题</span>
                <span className="text-sm text-gray-600">查看常见问题解答</span>
              </button>
              <button className="p-4 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="block font-medium text-gray-900">联系客服</span>
                <span className="text-sm text-gray-600">获取技术支持</span>
              </button>
            </div>
          </div>
        </div>

        {/* 保存按钮 */}
        <div className="flex justify-end">
          <button className="btn-primary">
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}