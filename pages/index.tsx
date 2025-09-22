import React, { useState } from 'react'
import Head from 'next/head'
import SearchBar from '../components/SearchBar'
import Highlights from '../components/Highlights'
import CoinTable from '../components/CoinTable'
import useDebounce from '../hooks/useDebounce'

export default function Home() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 500)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Head>
        <title>Crypto Dashboard</title>
      </Head>
      <header className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-bold mb-2">Crypto Dashboard</h1>
        <p className="text-sm text-gray-600">Live market data from CoinGecko</p>
      </header>
      <main className="max-w-6xl mx-auto space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          <div className="col-span-2">
            <div className="mb-4 flex justify-between items-center">
              <SearchBar value={query} onChange={setQuery} />
            </div>
            <div className="bg-white p-4 rounded shadow-sm">
              <CoinTable searchQuery={debounced} />
            </div>
          </div>
          <div>
            <Highlights />
          </div>
        </div>
      </main>
    </div>
  )
}
