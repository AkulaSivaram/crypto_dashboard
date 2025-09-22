import React,{useMemo,useRef,useState,useEffect} from 'react'
import useSWRInfinite from 'swr/infinite'
import CoinModal from './CoinModal'
const fetcher=(url:string)=>fetch(url).then(r=>r.json())
export default function CoinTable({searchQuery}:{searchQuery:string}){
 const [pageSize]=useState(50)
 const [sortKey,setSortKey]=useState<string|null>(null)
 const [sortDir,setSortDir]=useState<'asc'|'desc'>('desc')
 const [selected,setSelected]=useState<any|null>(null)
 const getKey=(pageIndex:number)=>`/api/coingecko/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${pageSize}&page=${pageIndex+1}&price_change_percentage=24h`
 const {data,error,size,setSize,isValidating}=useSWRInfinite(getKey,fetcher)
 const coins=useMemo(()=>data?data.flat():[],[data])
 const sentinelRef=useRef<HTMLDivElement|null>(null)
 useEffect(()=>{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting)setSize(s=>s+1)},{rootMargin:'400px'});if(sentinelRef.current)io.observe(sentinelRef.current);return()=>io.disconnect()},[setSize])
 const filtered=useMemo(()=>{let list=coins;if(searchQuery.trim()){const q=searchQuery.toLowerCase();list=list.filter((c:any)=>c.name.toLowerCase().includes(q)||c.symbol.toLowerCase().includes(q))}if(sortKey){list=[...list].sort((a:any,b:any)=>{const av=a[sortKey]??0;const bv=b[sortKey]??0;return sortDir==='desc'?bv-av:av-bv})}return list},[coins,searchQuery,sortKey,sortDir])
 const onSort=(key:string)=>{if(sortKey===key)setSortDir(d=>d==='desc'?'asc':'desc');else{setSortKey(key);setSortDir('desc')}};
 if(error)return<div>Error loading coins <button onClick={()=>window.location.reload()}>Retry</button></div>
 return(<div><table className="min-w-full text-sm"><thead><tr><th>#</th><th>Name</th><th onClick={()=>onSort('current_price')}>Price</th><th onClick={()=>onSort('price_change_percentage_24h')}>24h</th><th onClick={()=>onSort('market_cap')}>Market Cap</th><th onClick={()=>onSort('total_volume')}>Volume</th></tr></thead><tbody>{filtered.map((c:any)=>(<tr key={c.id} onClick={async()=>{const resp=await fetch(`/api/coingecko/coins/${c.id}`);const d=await resp.json();setSelected(d)}} className="hover:bg-gray-50 cursor-pointer"><td>{c.market_cap_rank}</td><td>{c.name}</td><td>${c.current_price}</td><td>{c.price_change_percentage_24h?.toFixed(2)}%</td><td>${c.market_cap}</td><td>${c.total_volume}</td></tr>))}</tbody></table><div ref={sentinelRef}>{isValidating?'Loading...':'Scroll to load more'}</div><CoinModal coin={selected} onClose={()=>setSelected(null)}/></div>)}
