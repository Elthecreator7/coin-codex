import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { Doughnut, Line } from 'react-chartjs-2'
import { Chart as ChartJs, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, plugins, scales, Legend, ArcElement } from 'chart.js'
import { FaStar, FaBell, FaChartLine, FaCoins, FaGlobe } from 'react-icons/fa'
import { MdOutlineCalendarToday, MdOutlineEmail } from 'react-icons/md'
import { BsGraphUp, BsPieChart } from 'react-icons/bs'

ChartJs.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, ArcElement, Legend)

const tabs = ['Top', 'Gainers', 'Losers']

// Market Overview Sidebar
const MarketOverviewSidebar = () => {
    const [activeTab, setActiveTab] = useState('Top')
    const [coins, setCoins] = useState([])
    const [marketCapHistory, setMarketCapHistory] = useState([])

    useEffect(() => {
        fetchCoins()
        fetchMarketCapHistory()
    }, [activeTab])

    const fetchCoins = async () => {
        try {
            const response = await axios.get(`https://api.coingecko.com/api/v3/coins/markets`, {
                params: {
                    vs_currency: 'usd',
                    order: 'market_cap_desc',
                    per_page: 100,
                    page: 1,
                    sparkline: false
                }
            }
            )
            const sorted = [...response.data]
            if (activeTab === 'Gainers') {
                sorted.sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
            } else if (activeTab === 'Losers') {
                sorted.sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
            }

            setCoins(sorted.slice(0, 5))
        } catch (error) {
            console.log('Failed to fetch coins', error)
            console.error('Failed to fetch coins', error)
        }
    }

    const fetchMarketCapHistory = async () => {
        try {
            const response = await axios.get('https://api.coingecko.com/api/v3/global')
            const marketCap = response.data.data.total_market_cap.usd
            const percentChange = response.data.data.market_cap_change_percentage_24h_usd
            setMarketCapHistory({ marketCap, percentChange })
        } catch (error) {
            console.log("Failed to fecth market cap", error)
            console.error("Failed to fecth market cap", error)
        }
    }

    const chartData = {
        labels: Array.from({ length: 10 }, (_, i) => ''),
        datasets: [
            {
                label: 'Market Cap',
                data: Array.from({ length: 10 }, (_, i) => marketCapHistory.marketCap * (1 + i * 0.01)),
                borderColor: '#22c55e',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0
            }
        ]
    }

    const chartOptions = {
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: { display: false },
            y: { display: false }
        }
    }

    return (
        <div className="bg-gray-800 border border-gray-800  shadow-md rounded-sm text-white w-full">
            <div className="mb-3 bg-gray-700 p-4 rounded-t-md">
                <h3 className="text-lg font-semibold">Market Overview</h3>
                <div className="flex gap-3 text-sm text-gray-400 mt-1">
                    <span className="cursor-pointer text-white">24H</span>
                    <span className="cursor-pointer">7D</span>
                    <span className="cursor-pointer">1M</span>
                    <span className="cursor-pointer">1Y</span>
                </div>
            </div>

            <div className="mb-4 text-center p-4">
                <p className="text-xs text-gray-400">Total Market Cap</p>
                <p className="text-xl font-bold">${(marketCapHistory.marketCap / 1e12).toFixed(2)}T <span className="text-green text-sm">({marketCapHistory.percentChange?.toFixed(2)}%)</span></p>
            </div>

            <Line data={chartData} options={chartOptions} height={80}></Line>

            {/* Tab Nav */}
            <div className="flex justify-between text-sm mt-4 border-b border-gray-700 p-4">
                {tabs.map(tab => (
                    <button key={tab} className={`pb-1 ${activeTab === tab ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400'}`} onClick={() => setActiveTab(tab)}>
                        {tab} {tab === 'Gainers' && <span className='text-green-400'>(78%)</span>}
                        {tab === 'Losers' && <span className='text-red-400'>(22%)</span>}
                    </button>
                ))}
            </div>

            {/* Coins List */}
            <div className="mt-4 text-sm space-y-2 p-4">
                {coins.map(coin => (
                    <div key={coin.id} className='flex items-center justify-between'>
                        <div className="flex items-center gap-2">
                            <img src={coin.image} alt={coin.symbol} className='w-5 h-5' />
                            <span>{coin.symbol.toUpperCase()}</span>
                        </div>
                        <span>${coin.current_price.toLocaleString()}</span>
                        <span className={coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                            {coin.price_change_percentage_24h.toFixed(2)}%
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

// Explore Tools sidebar
const ExploreToolsSideBar = () => {
    const tools = [
        { icon: <FaStar></FaStar>, label: 'Watchlist' },
        { icon: <BsPieChart></BsPieChart>, label: 'Portfolio' },
        { icon: <FaBell></FaBell>, label: 'Alerts' },
        { icon: <FaChartLine></FaChartLine>, label: 'Market Overview' },
        { icon: <FaCoins></FaCoins>, label: 'Converter' },
        { icon: <MdOutlineCalendarToday></MdOutlineCalendarToday>, label: 'ICO Calendar' },
        { icon: <BsGraphUp></BsGraphUp>, label: 'Stocks' },
    ];

    return (
        <div className="bg-[#2a384b] text-white rounded-md text-sm">
            <div className="bg-gray-500 rounded-t-sm p-4">
                <h3 className="font-semibold text-lg mb-3">Explore our Tools</h3>
            </div>
            <ul className="space-y-2 p-6">
                {tools.map((tool, index) => (
                    <li key={index} className='flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer'>
                        <span className="text-base">{tool.icon}</span>
                        <span>{tool.label}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

// AD Side Bar
const AdBannerSidebar = () => {
    return (
        <div className="bg-[#2a384b]">
            <img src={assets.ad2} alt="Ad Banner" className='w-full object-cover' />
        </div>
    )
}

//Second AD
const SecondAdSidebar = () => {
    return (
        <div className="bg-[#2a384b]">
            <img src={assets.second_ad} alt="Second Ad" className='w-full object-cover' />
        </div>
    )
}

// News Letter Sidebar
const SubscribeNewsletterSidebar = () => {
    return (
        <div className="bg-[#2a384b] text-white p-4 rounded-lg text-sm">
            <h3 className="font-semibold mb-2">Never miss a story...</h3>
            <button className="w-full bg-blue-500 text-white py-2 rounded-md flex items-center justify-center gap-2 hover:bg-blue-600 transition">
                <MdOutlineEmail className='text-lg'></MdOutlineEmail>
                Subscribe to Newletter
            </button>
        </div>
    )
}

// Exchange Section
const ExchangeSection = () => {
    const stats = [
        { label: "Top Gainer (24h)", pair: "STAR10/USDT", value: "0.00200", percent: "+1.25", color: "text-green-400" },
        { label: "Top Loser (24h)", pair: "CATS/USDT", value: "0.2600", percent: "-7.40%", color: "text-red-400" },
        { label: "Top Volume", pair: "BTC/USDT", value: "108,002", percent: "+0.44%", color: "text-green-400" },
        { label: "Recently Added", pair: "SAHARA/USDT", value: "0.080760", percent: "-1.47%", color: "text-red-400" }
    ]

    const filters = [
        "All",
        "BTC",
        "ETH",
        "ALTS",
        "Stablecoins",
        "Fiat"
    ]

    const tableData = [
        { pair: 'BTC/USDT', price: '108,002/$108,555', change: "0.96%", volume: "$108.88M", action: "Trade Now", icon: assets.btc, changeColor: "text-green-400" },
        { pair: 'ETH/USDT', price: '2,540.46/$2,540.84', change: "2.14%", volume: "$100.99M", action: "Trade Now", icon: assets.eth, changeColor: "text-green-400" },
        { pair: 'SOL/USDT', price: '151.28/$151.30', change: "2.43%", volume: "$27.88M", action: "Trade Now", icon: assets.sol, changeColor: "text-green-400" },
        { pair: 'ADA/USDT', price: '0.583300/$0.583387', change: "1.50%", volume: "$13.68M", action: "Trade Now", icon: assets.ada, changeColor: "text-green-400" },
        { pair: 'H/USDT', price: '0.079576/$0.079588', change: "-3.37%", volume: "$13.24M", action: "Trade Now", icon: assets.h, changeColor: "text-red-400" },
        { pair: 'AAVE/USDT', price: '276.58/$276.62', change: "4.65%", volume: "$108.88M", action: "Trade Now", icon: assets.aave, changeColor: "text-green-400" },
        { pair: 'TON/USDT', price: '2.91/$2.91', change: "3.00%", volume: "$11.28M", action: "Trade Now", icon: assets.ton, changeColor: "text-green-400" },
        { pair: 'UNI/USDT', price: '7.39/$7.39', change: "1.32%", volume: "$10.19M", action: "Trade Now", icon: assets.uni, changeColor: "text-green-400" },
        { pair: 'XRP/USDT', price: '2.26/$2.26', change: "1.20%", volume: "$9.60M", action: "Trade Now", icon: assets.xrp, changeColor: "text-green-400" },
        { pair: 'ACX/USDT', price: '0.136300 /$0.13632', change: "3.65%", volume: "$9.40M", action: "Trade Now", icon: assets.acx, changeColor: "text-green-400" },
    ]


    return (
        <div className="space-y-6 bg-[#2a384b] rounded-sm p-6">
            {/* Exchange Header */}
            <div className='p-3 flex justify-between items-start flex-wrap gap-4 border-b border-b-gray-600'>
                <div className="flex gap-4 items-center">
                    <img src={assets.orangx} alt="orangx" className='w-16 h-16' />
                    <div>
                        <h2 className="text-2xl font-bold">OrangX Exchange</h2>
                        <p className="text-sm text-gray-400">OrangeX Review, Crypto List & Volume</p>
                    </div>
                </div>
                <button className="bg-blue-400 text-white px-10 py-3 rounded-md font-semibold cursor-pointer">Trade Now</button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((item, index) => (
                    <div key={index} className='bg-[#2a384b] border border-gray-600 p-4 rounded-lg'>
                        <p className="text-sm text-gray-400">{item.label}</p>
                        <p className='font-semibold mt-1'>{item.pair} <span className={`${item.color} text-sm ml-2`}>{item.percent}</span></p>
                        <p className="text-xs text-gray-400 mt-1">{item.value}</p>
                    </div>
                ))}
            </div>

            {/* Filter and search */}
            <div className="flex flex-wrap  justify-between items-center gap-4">
                <div className="flex flex-wrap gap-2">
                    {filters.map((tag, index) => (
                        <button key={index} className={`px-4 py-1 rounded-md text-sm font-medium border border-gray-700 ${tag === "ALL" ? 'bg-blue-600' : 'bg-transparent text-gray-300'}`}>
                            {tag}
                        </button>
                    ))}
                </div>
                <input
                    type="text"
                    placeholder='Search...'
                    className='bg-[#2a384b] text-sm px-4 py-2  text-white placeholder-gray-400 border border-gray-700 w-60'
                />
            </div>

            <div className="border border-gray-700">
                {/* Table Header       */}
                <div className="hidden md:grid grid-cols-5 gap-2 px-4 py-4 text-xs text-gray-400 uppercase border-b border-gray-700">
                    <span>Pair</span>
                    <span>Price</span>
                    <span>Change</span>
                    <span>Volume</span>
                    <span className='text-right'>Action</span>
                </div>

                {/* Table Rows */}
                {
                    tableData.map((item, index) => (
                        <div key={index} className='grid grid-cols-1 md:grid-cols-5 gap-2 px-4 py-3 bg-[#2a384b] rounded-md text-sm border-b border-b-gray-700'>
                            {/* pair */}
                            <div className="flex items-center gap-2">
                                 <span className='md:hidden font-medium text-gray-400 mr-[135px]'>Pair:</span>
                                <img src={item.icon} alt="" className='w-5 h-5 sm:w-6 sm:h-6' />
                                {item.pair}
                            </div>
                            {/* Price */}
                            <div className="flex md:block items-center justify-between">
                                <span className="md:hidden text-gray-400">Price:</span>
                                {item.price}
                            </div>
                            {/* Change */}
                            <div className="flex md:block items-center justify-between">
                                <span className="md:hidden text-gray-400">Change:</span>
                                <span className={item.changeColor}>{item.change}</span>
                            </div>

                            {/* Volume */}
                            <div className="flex md:block items-center justify-between">
                                <span className="md:hidden text-gray-400">Volume:</span>
                                {item.volume}
                            </div>
                            {/* Action */}
                            <div className="flex md:block items-center justify-between md:justify-self-end">
                                <span className="md:hidden text-gray-400">Action:</span>
                                 <button className='text-right cursor-pointer'>{item.action}</button>
                            </div>
                        </div>
                    ))
                }
            </div>

            {/* Pagination */}
            <div className='flex justify-center items-center gap-2 mt-4'>
                {[1, 2, 3, 4, 5,].map((page) => (
                    <button key={page} className={`px-3 py-1 rounded-md ${page === 1 ? "bg-blue-600" : "bg-[#1f2b3a] text-gray-300"}`}>{page}</button>
                ))}
            </div>

            {/* Description */}
            <div className="flex justify-center items-center p-2">
                <p className='text-gray-500 text-sm'>The OrangeX cryptocurrency exchange recorded $695.53M in trading volume over the last 24 hours. <span className='text-gray-100'>BTC/USDT</span> is currently the most active trading pair on OrangeX, and saw $191.93M in trading volume in the last 24 hours. The biggest gainer on OrangeX today is <span className='text-gray-100'>BINANCEDOG/USDT</span>, which increased by <span className="text-green-600">82.92%</span> on the day. The worst performing pair on OrangeX is currently <span className="text-gray-100">GOG/USDT</span>, which saw a <span className="text-red-600">-12.97%</span> drop. On OrangeX, you can currently trade 364 trading pairs across 1 markets.</p>
            </div>
        </div>

    )
}

//The section with the doughnut

const ExchangeMarketOverview = () => {
    const marketData = [
        { label: '24h Trading Volume', value: '$695.53' },
        { label: 'Exchange Rank', value: '#54' },
        { label: 'Cryptocurrency', value: '362' },
        { label: 'Fiat Currencies', value: '_' },
        { label: 'Stablecoins', value: '3' },
        { label: 'Market Share', value: '0.26%' },
    ];

    const doughnutData = {
        labels: ['Stablecoins', 'Bitcoin', 'Ethereum', 'Fiat', 'Others'],

        datasets: [
            {
                data: [100, 0, 0, 0, 0],
                backgroundColor: ['#2dd4bf', '#facc15', '#4ade80', '#818cf8', '#c084fc'],
                borderWidth: 0,
            },
        ],
    }

    const legendItems = [
        { name: 'Stablecoins', percent: 100, color: 'bg-teal-400' },
        { name: 'Bitcoin', percent: 0, color: 'bg-yellow-400' },
        { name: 'Ethereum', percent: 0, color: 'bg-green-400' },
        { name: 'Fiat', percent: 0, color: 'bg-indigo-400' },
        { name: 'Others', percent: 0, color: 'bg-purple-400' },
    ];

    return (
        <div className='bg-[#2a384b] text-white p-6 rounded-lg'>
            <h2 className="text-2xl font-semibold mb-3">Market Overview</h2>
            <div className="h-1 w-24 bg-blue-500 mb-6"></div>

            <div className="space-y-4 text-sm sm:text-base mb-10">
                {/* Info List */}
                <ul className="space-y-4">
                    {marketData.map((item, index) => (
                        <li key={index} className=' pb-2 flex justify-between border-b border-gray-700 py-2'>
                            <span className="text-gray-300">{item.label}</span>
                            <span className="font-semibold">{item.value}</span>
                        </li>
                    ))}
                </ul>
            </div>
            {/* Chart and Legend */}
            <div className="flex flex-row items-center w-full max-w-[300px] mx-auto gap-5">
                <div className="w-40 h-40">
                    <Doughnut data={doughnutData} options={
                        {
                            plugins: {
                                legend: {
                                    display: false,
                                },
                                tooltip: {
                                    enabled: true,
                                },
                            },
                            cutout: '60%',
                            responsive: true,
                            maintainAspectRatio: false,
                        }
                    }></Doughnut>
                </div>
                <div className="mt-6 space-y-2">
                    {legendItems.map((item, index) => (
                        <div key={index} className='flex items-center space-x-2 text-sm text-gray-300'>
                            <span className={`w-3 h-3 ${item.color}`}></span>
                            <span>{item.name}</span>
                            <span className="text-white">({item.percent}%)</span>
                        </div>
                    ))}
                </div>
            </div>
            {/* Description */}
            <div className="flex justify-center items-center p-2 mt-4">
                <p className='text-[#7d8c9e] text-sm'>With a trading volume of $725.79M and a market share of 0.28%, OrangeX is currently ranked 55 among all cryptocurrency exchanges. currently lists 362 cryptocurrencies , 3 stablecoins.</p>
            </div>
        </div>
    )
}


//Stable Coins Section
const StablecoinsSection = () => {
    const stablecoins = [
        { symbol: 'USDT', name: 'Tether', icon: assets.tether },
        { symbol: 'USDC', name: 'USD Coin', icon: assets.usd_coins },
        { symbol: 'XAUT', name: 'Tether Gold', icon: assets.tether_gold },
    ];

    return (
        <section className='bg-[#2a384b] p-6 rounded-lg mt-8'>
            <h2 className="text-2xl font-semibold mb-3">Stablecoins on OrangX</h2>
            <div className="h-1 w-24 bg-blue-500 mb-6"></div>

            <p className='text-[#7d8c9e] text-sm mb-5'>OrangeX supports various stablecoins including Tether, USD Coin, and Tether Gold. Tether is the most popular stablecoin on OrangeX and saw $725.79M in trading volume over the last 24 hours.</p>

            <h3 className='text-white text-xl font-semibold mb-3'>Stablecoins</h3>
            <div className="flex flex-wrap gap-4">
                {stablecoins.map((coin) => (
                    <div key={coin.symbol} className='w-32 flex flex-col items-start p-2 border border-gray-600 rounded-sm text-sm text-white text-center'>
                        <div className="flex items-start justify-center gap-2">
                            <img src={coin.icon} alt={coin.symbol} className='w-5 h-5' />
                            <p className='font-bold'>{coin.symbol}</p>
                        </div>
                        <p className="text-sm text-gray-300 ml-5">{coin.name}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}


//About Section
const AboutExchangeSection = () => {
    const features = [
        'Fiat Gateway',
        'Credit Card Purchase',
        'Margin/Leverage Trading',
        'Decentralized Exchange',
        'Launchpad',
        'Desktop App',
        'Mobile App',
        'OTC (Over-The-Counter)'
    ]

    return (
        <section className='bg-[#2a384b] p-6 mt-8 flex flex-col md:flex-row md:justify-between gap-6'>
            <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-3">About OrangX</h2>
                <div className="h-1 w-24 bg-blue-500 mb-6"></div>
                <p className='text-[#7d8c9e] text-sm mb-5'>OrangeX is a crypto exchange launched in 2021 and registered in Seychelles. It offers spot, derivatives, and copy trading with low fees, high liquidity, and advanced security.</p>
                <button className="flex items-center gap-2 px-4 py-2 text-white border border-gray-600 rounded-sm hover:bg-gray-800 text-sm">
                    <FaGlobe></FaGlobe>
                    Website
                </button>
            </div>

            <div className="p-5 bg-[#1c2837] rounded-md w-full md:w-[300px] mt-8">
                <h3 className="text-white font-semibold text-sm mb-4">OrangX Features</h3>
                <ul className='text-gray-300 text-xs'>
                    {features.map((feature, index) => (
                        <li key={index} className='flex justify-between items-center'>
                            {feature}
                            <span className="text-gray-500 text-lg">x</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

//FAQ
const ExchangeFAQ = () => {
    const faqs = [
        {
            question: "Is OrangX safe?",
            answer: 'Yes, OrangX is a trusted exchange platform, certified and trusted by many'
        },
        {
            question: "How do you put money in OrangX?",
            answer: 'You can fund your account on OrangX by depositing cryptocurrency.'
        },
        {
            question: "Can you deposit fiat on OrangX?",
            answer: "No, you can't deposit fiat currency on OrangX. This means that OrangeX is designed for users who already own some cryptocurrency."
        },
        {
            question: "Can you buy crypto on OrangX with credit card?",
            answer: "Currently, you can't buy crypto with a credit card on OrangeX. If you're looking to buy cryptocurrency with a credit card, you can check out our list of the top exchanges that allow you to buy crypto with a credit card."
        },
        {
            question: "Can I trade with USDT stablecoin on OrangX?",
            answer: "Yes, you can trade with the USDT stablecoin on OrangX across 364 trading pairs. In the last 24 hours, OrangeX handled $725.79M worth of USDT trading volume."
        },
        {
            question: "Does OrangX have a mobile app?",
            answer: 'No, the OrangX exchange currently does not have an official mobile app.'
        },
        {
            question: "Is OrangX a centralized or decentralized exchange?",
            answer: 'OrangeX is a centralized cryptocurrency exchange. This means that OrangeX manages users cryptocurrency deposits, and its systems handle the trades happening on the platform. Centralized cryptocurrency exchanges are suitable for all types of users, ranging from beginners to professional traders.'
        },
        {
            question: "How many cryptocurrencies can I trade on OrangX?",
            answer: 'You can trade [object Set] tokens on OrangeX across 364 trading pairs.In total, OrangX handled $725.79M worth of trades in the last 24 hours.'
        },
    ];

    return (
        <div className='text-white px-6 py-10'>
            <h2 className="text-2xl font-semibold mb-3">OrangX FAQ</h2>
            <div className="h-1 w-24 bg-blue-500 mb-6"></div>

            <div className="space-y-6">
                {faqs.map((faq, index) => (
                    <div key={index} className='border-b border-gray-600 p-2'>
                        <h3 className="text-md md:text-lg font-semibold mb-1">{faq.question}</h3>
                        <p className="text-gray-400 text-sm mb-4">{faq.answer}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

const ExchangePage = () => {
    return (
        <section className='bg-gray-800 text-white px-4 py-8 md:px-6 lg:px-12'>
            <div className="max-w-screen mx-auto flex flex-col lg:flex-row gap-6">
                {/*Left Column- Main Content*/}
                <div className="w-full lg:w-3/4 space-y-6 bg-[#2a384b] shadow-xl">
                    <ExchangeSection></ExchangeSection>
                    <ExchangeMarketOverview></ExchangeMarketOverview>
                    <StablecoinsSection></StablecoinsSection>
                    <AboutExchangeSection></AboutExchangeSection>
                    <ExchangeFAQ></ExchangeFAQ>
                </div>

                {/* Right: Sidebar Sections */}
                <aside className='w-full lg:w-1/4 space-y-6'>
                    <ExploreToolsSideBar></ExploreToolsSideBar>
                    <AdBannerSidebar></AdBannerSidebar>
                    <MarketOverviewSidebar></MarketOverviewSidebar>
                    <SecondAdSidebar></SecondAdSidebar>
                    <SubscribeNewsletterSidebar></SubscribeNewsletterSidebar>
                </aside>
            </div>
        </section>
    )
}

export default ExchangePage