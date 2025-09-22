type Props={coin:any|null,onClose:()=>void}
export default function CoinModal({coin,onClose}:Props){if(!coin)return null;return(
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
 <div className="bg-white max-w-xl w-full p-4 rounded">
  <div className="flex justify-between items-center mb-4">
   <h3 className="text-xl font-semibold">{coin.name} ({coin.symbol?.toUpperCase()})</h3>
   <button onClick={onClose} className="px-3 py-1 rounded bg-gray-100">Close</button>
  </div>
  <div className="space-y-2">
   <p>Market Cap Rank: {coin.market_cap_rank}</p>
   <p>Current Price: ${coin.market_data?.current_price?.usd ?? 'N/A'}</p>
   <p>Market Cap: ${coin.market_data?.market_cap?.usd ?? 'N/A'}</p>
   <p>24h Change: {coin.market_data?.price_change_percentage_24h?.toFixed(2)}%</p>
  </div>
 </div>
</div>)}
