export default function StrategyPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-400">策略组合</h1>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg">
              + 新建策略
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">策略示例</h2>
            <div className="space-y-4">
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">保守策略</span>
                  <span className="text-green-400">运行中</span>
                </div>
                <div className="text-sm text-gray-400 mb-2">
                   whale_A 50% + whale_B 30% + whale_C 20%
                </div>
                <div className="flex gap-2">
                  <span className="text-xs bg-gray-600 px-2 py-1 rounded">止损 5%</span>
                  <span className="text-xs bg-gray-600 px-2 py-1 rounded">仓位 10%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">策略配置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">策略名称</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2"
                  placeholder="输入策略名称"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">选择聪明钱</label>
                <select className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2">
                  <option>选择地址...</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">权重 (%)</label>
                <input 
                  type="number" 
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2"
                  placeholder="50"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}