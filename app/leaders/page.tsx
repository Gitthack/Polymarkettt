export default function LeadersPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-blue-400">聪明钱管理</h1>
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg">
              + 添加地址
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">别名</th>
                <th className="px-4 py-3 text-left">地址</th>
                <th className="px-4 py-3 text-left">交易数</th>
                <th className="px-4 py-3 text-left">胜率</th>
                <th className="px-4 py-3 text-left">收益</th>
                <th className="px-4 py-3 text-left">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-700">
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  暂无聪明钱地址，点击右上角添加
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}