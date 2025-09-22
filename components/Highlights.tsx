import useSWR from 'swr'
const fetcher=(url:string)=>fetch(url).then(r=>r.json())
export default function Highlights(){
 const {data:markets,error}=useSWR(['/api/coingecko/coins/markets?vs_currency=usd&per_page=100&page=1&price_change_percentage=24h'],fetcher)
 const {data:trending}=useSWR(['/api/coingecko/search/trending'],fetcher)
 if(error)return<div>Failed to load highlights</div>
 if(!markets)return<div>Loading highlights...</div>
 const sorted=[...markets].sort((a:any,b:any)=>(b.price_change_percentage_24h??0)-(a.price_change_percentage_24h??0))
 const gainers=sorted.slice(0,5)
 const losers=sorted.slice(-5).reverse()
 return(<div className="grid gap-4">
  <Tile title="Top Gainers">{gainers.map((c:any)=><div key={c.id}>{c.name} {c.price_change_percentage_24h?.toFixed(2)}%</div>)}</Tile>
  <Tile title="Top Losers">{losers.map((c:any)=><div key={c.id}>{c.name} {c.price_change_percentage_24h?.toFixed(2)}%</div>)}</Tile>
  <Tile title="Trending">{trending?.coins?.map((c:any)=><div key={c.item.id}>{c.item.name}</div>)}</Tile>
 </div>)}
function Tile({title,children}:{title:string,children:any}){return<div className="p-3 border rounded bg-white shadow-sm"><h4 className="font-semibold mb-2">{title}</h4>{children}</div>}
