import axios from 'axios'
export const cg = axios.create({ baseURL:'/api/coingecko' })
export const fetchMarkets = (params:Record<string,any>)=>cg.get('/coins/markets',{params})
export const fetchCoin = (id:string,params={})=>cg.get(`/coins/${id}`,{params})
export const fetchTrending = ()=>cg.get('/search/trending')
export const fetchSearch = (query:string)=>cg.get('/search',{params:{query}})
