export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-400">Polymarket 跟单平台</h1>
            <nav className="flex gap-6">
              <a href="/" className="text-gray-300 hover:text-white">首页</a>
              <a href="/leaders" className="text-gray-300 hover:text-white">聪明钱</a>
              <a href="/ranking" className="text-gray-300 hover:text-white">排行榜</a>
              <a href="/strategy" className="text-gray-300 hover:text-white">策略</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard title="跟踪地址" value="0" icon="👥" />
          <StatCard title="今日信号" value="0" icon="📊" />
          <StatCard title="累计收益" value="+0%" icon="💰" color="green" />
          <StatCard title="运行策略" value="0" icon="🤖" />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">快速开始</h2>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg text-left">
                <div className="font-medium">+ 添加聪明钱</div>
                <div className="text-sm text-gray-400">跟踪优秀交易者的地址</div>
              </button>
              <button className="w-full bg-gray-700 hover:bg-gray-600 px-4 py-3 rounded-lg text-left">
                <div className="font-medium">📈 查看排行榜</div>
                <div className="text-sm text-gray-400">发现高胜率的交易者</div>
              </button>
              <button className="w-full bg-gray-700 hover:bg-gray-600 px-4 py-3 rounded-lg text-left">
                <div className="font-medium">🎯 创建策略</div>
                <div className="text-sm text-gray-400">组合多个聪明钱信号</div>
              </button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">平台状态</h2>
            <div className="space-y-4">
              <StatusItem label="Polymarket API" status="connected" />
              <StatusItem label="数据同步" status="idle" />
              <StatusItem label="自动交易" status="disabled" />
              <div className="mt-4 p-3 bg-gray-700 rounded text-sm text-gray-400">
                最后更新: 刚刚
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color = 'blue' }: { 
  title: string; 
  value: string; 
  icon: string;
  color?: 'blue' | 'green' | 'red';
}) {
  const colorClasses = {
    blue: 'bg-blue-900/30 border-blue-700',
    green: 'bg-green-900/30 border-green-700',
    red: 'bg-red-900/30 border-red-700',
  };

  return (
    <div className={`${colorClasses[color]} border rounded-lg p-4`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-400">{title}</div>
    </div>
  );
}

function StatusItem({ label, status }: { label: string; status: 'connected' | 'idle' | 'disabled' }) {
  const statusColors = {
    connected: 'bg-green-500',
    idle: 'bg-yellow-500',
    disabled: 'bg-gray-500',
  };

  const statusText = {
    connected: '已连接',
    idle: '空闲',
    disabled: '未启用',
  };

  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${statusColors[status]}`}></div>
        <span className="text-sm text-gray-400">{statusText[status]}</span>
      </div>
    </div>
  );
}