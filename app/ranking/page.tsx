export default function RankingPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-400">聪明钱排行榜</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-6">
          <button className="bg-blue-600 px-4 py-2 rounded-lg">胜率榜</button>
          <button className="bg-gray-700 px-4 py-2 rounded-lg">收益榜</button>
          <button className="bg-gray-700 px-4 py-2 rounded-lg">活跃榜</button>
        </div>

        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">排名</th>
                <th className="px-4 py-3 text-left">地址</th>
                <th className="px-4 py-3 text-left">胜率</th>
                <th className="px-4 py-3 text-left">总收益</th>
                <th className="px-4 py-3 text-left">交易数</th>
                <th className="px-4 py-3 text-left">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-700">
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  数据加载中...
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}