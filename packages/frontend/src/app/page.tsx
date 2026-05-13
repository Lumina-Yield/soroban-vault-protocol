export default function VaultDashboard() {
  return (
    <main className="w-full max-w-lg p-8 bg-slate-900 rounded-3xl shadow-2xl border border-slate-800">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-emerald-400">Lumina Yield</h1>
          <p className="text-slate-400 text-sm">USDC Auto-Compounder</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-500 text-sm px-5 py-2.5 rounded-full font-medium transition-all">
          Connect Wallet
        </button>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <p className="text-slate-400 text-xs mb-1">Total Value Locked</p>
          <p className="text-xl font-bold">$0.00</p>
        </div>
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <p className="text-slate-400 text-xs mb-1">Current APY</p>
          <p className="text-xl font-bold text-emerald-400">8.4%</p>
        </div>
      </div>

      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 mb-4 focus-within:border-emerald-500 transition-colors">
        <label className="block text-xs text-slate-500 mb-2">Deposit USDC</label>
        <div className="flex justify-between items-center">
          <input 
            type="number" 
            placeholder="0.00" 
            className="bg-transparent text-3xl outline-none w-3/4 font-light"
          />
          <span className="text-slate-400 font-medium">USDC</span>
        </div>
      </div>

      <button disabled className="w-full bg-slate-800 text-slate-500 font-bold py-4 rounded-2xl cursor-not-allowed">
        Enter Deposit Amount
      </button>
    </main>
  );
}