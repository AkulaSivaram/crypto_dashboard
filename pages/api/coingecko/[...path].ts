import type { NextApiRequest, NextApiResponse } from 'next'
import fetch from 'node-fetch'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { path = [] } = req.query
  const restPath = Array.isArray(path) ? path.join('/') : path
  const base = 'https://api.coingecko.com/api/v3'
  const url = new URL(`${base}/${restPath}`)
  Object.entries(req.query).forEach(([k,v])=>{ if(k==='path')return; if(Array.isArray(v)) v.forEach(val=>url.searchParams.append(k,String(val))); else url.searchParams.append(k,String(v)) })
  const headers:Record<string,string> = { 'Accept':'application/json' }
  if(process.env.COINGECKO_API_KEY) headers['X-CG-Pro-API-Key'] = process.env.COINGECKO_API_KEY
  try {
    const r = await fetch(url.toString(), { headers })
    const text = await r.text()
    res.status(r.status).setHeader('Content-Type','application/json').send(text)
  } catch(err:any) {
    res.status(500).json({ error:'proxy failed', detail:String(err) })
  }
}
