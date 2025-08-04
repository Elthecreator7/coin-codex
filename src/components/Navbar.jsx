import React, { useState } from 'react'
import { IoMdMenu, IoIosClose, IoIosArrowDown, IoMdSearch } from "react-icons/io";
import { assets } from '../assets/assets';


const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileDropdown, setMobileDropdown] = useState(null)

    const toggleMenu = () => {
        setMobileOpen(!mobileOpen)
        setMobileDropdown(null)
    }

    const handleDropdown = (type) => {
        setActiveDropdown(activeDropdown === type ? null : type)
    }

    const handleMobileDropdown = (type) => {
        setMobileDropdown(mobileDropdown === type ? null : type)
    }

    const navItems = [
        { title: "CRYPTO", hasDropdown: true },
        { title: "STOCKS", hasDropdown: true },
        { title: "FOREX", hasDropdown: true },
        { title: "GOLD", hasDropdown: false },
        { title: "PORTFOLIO", hasDropdown: false },
        { title: "EXCHANGES", hasDropdown: true },
        { title: "TOKENSALES", hasDropdown: true },
        { title: "NEWS", hasDropdown: false },
        { title: "TOOLS", hasDropdown: false },
        { title: "HOTSPOT", hasDropdown: false }
    ]

    const dropdownData = {
        CRYPTO: {
            title: "CRYPTOCURRENCY MARKET",
            items: [
                { label: "All Cryptocurrency", desc: "Explore live prices and data for all cryptocurrencies" },
                { label: "Market Overview", desc: "Track key market data, trends, and performance insights" },
                { label: "Gainers & Losers", desc: "View the top and worst-performing assets in the market" },
                { label: "All Token Sales", desc: "Stay updated on upcoming and ongoing token sales and presales" },
                { label: "Crypto Predictions", desc: "Find out where the crypto market could be headed" },
                { label: "Crypto Sectors", desc: "Analyze the market performance across crypto sector" },
                { label: "Undervalued", desc: "Discover long and short investment opportunities" },
                { label: "Exchanges", desc: "Compare trading, security, and listing data across exchanges" },
            ],
            tools: [
                { label: "My Portfolio", desc: "Monitor and track your cryptocurrency holdings in real-time" },
                { label: "Crypto Alerts", desc: "Set up custom alerts for sudden price changes and price targets" },
                { label: "APY Calculator", desc: "Estimate your annual percentage yield for crypto staking" },
                { label: "Historical Data", desc: "Explore historical cryptocurrency market data" },
                { label: "My Watchlist", desc: "Remove the clutter and only track the coins you care about" },
                { label: "Profit Calculator", desc: "Calculate your potential profits from crypto investments" },
                { label: "DCA Calculator", desc: "Backtest dollar-cost averaging strategy for your investments" },
                { label: "Event Calendar", desc: "Connect with like-minded people at the industry's top events" },
            ]
        },
        STOCKS: {
            title: "STOCK MARKET",
            items: [
                { label: "All Stocks", desc: "Explore live prices and data for all stocks" },
                { label: "Stock Forecast", desc: "Find out where the stock market could be headed" },
            ],
            tools: [
                { label: "My Portfolio", desc: "Monitor and track your stock portfolio in real-time" },
                { label: "Dividend Calculator", desc: "Calculate your dividend earnings and reinvestment potential" },
                { label: "Stock Split Calculator", desc: "Determine the impact of stock splits on your holdings" },
                { label: "My Watchlist", desc: "Remove the clutter and only track stocks you care about" },
                { label: "Stock Profit Calculator", desc: "Estimate potential profits from your stock investments" },
                { label: "DCA Calculator", desc: "Backtest dollar-cost averaging strategy for your investments" },
            ]
        },
        FOREX: {
            title: "FOREX MARKET",
            items: [
                { label: "All Forex Pairs", desc: "Explore live exchange rates for all major forex pairs" },
                { label: "Forex Forecasts", desc: "Discover algorithmic predictions for upcoming forex movements" },
            ],
            tools: [
                { label: "My Portfolio", desc: "Track and manage your fiat investments in real-time" },
                { label: "My Watchlist", desc: "Remove the clutter and only track forex pairs you care about" },
            ]
        },
        EXCHANGES: {
            title: "FOREX MARKET",
            items: [
                { label: "Kraken", desc: "The most secure cryptocurrency exchange." },
                { label: "Binance", desc: "Make profits by trading Bitcoin and altcoins with leverage up to 100x." },
                { label: "Uphold", desc: "Uphold is the easiest way to buy and sell cryptocurrency." },
            ],
            tools: [
                { label: "All Exchanges", desc: "We support 404 crypto exchanges with a total volume of $ 168.28B over the last 24 hours." },
            ]
        },
        TOKENSALES: {
            title: "TOKEN SALES",
            items: [
                { label: "All Token Sales", desc: "A comprehensive list of all upcoming and completed token sales" },
                { label: "ICO List", desc: "Catch the hottest upcoming ICOs and find information about your favorite crypto projects" },
                { label: "IEO List", desc: "Stay on top of the IEO market with a regularly updated list of token sales and IEO platforms" },
                { label: "STO List", desc: "Track the latest security token offerings" },
                { label: "IDO List", desc: "Follow the latest Initial DEX Offerings with our IDO calendar" },
                { label: "Parachain Auctions", desc: "Track the hottest Parachain auctions on Polkadot, Kusama, and more" },
            ],
        },
    }

    const renderDropdown = (key) => {
        const section = dropdownData[key]
        return (
            <div className='w-full bg-gray-900 text-white z-50 shadow-xl'>
                <div className="max-w-screen-xl mx-auto p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div>
                        <h3 className="font-semibold mb-3">{section.title}</h3>
                        {section.items.map((item, i) => (
                            <div key={i} className='mb-4'>
                                <p className='font-semibold'>{item.label}</p>
                                <p className="text-sm text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    {section.tools && (
                        <div>
                            <h3 className="font-semibold mb-3">Popular tools</h3>
                            {section.tools.map((item, i) => (
                                <div key={i} className='mb-4'>
                                    <p className="font-semibold">{item.label}</p>
                                    <p className="text-sm text-gray-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )
    }

    return (
        <header className='bg-[#1a1d26] text-white'>
            {/* Top Navbar */}
            <div className="bg-gray-800 text-sm text-white px-4 py-2 overflow-x-auto white flex justify-between items-center">
                <div className="flex gap-4 text-green-400 font-medium">
                    <span className='border-r border-r-gray-500 px-2 py-1 md:px-3 md:py-2 cursor-pointer hover:bg-gray-900'>M.Cap : $3.33T(0.50%)</span>
                    <span className="text-red-400 border-r border-r-gray-500 px-2 py-1 md:px-3 md:py-2 cursor-pointer hover:bg-gray-900">BTC Dom: 64.37% (-0.11%)</span>
                    <span className="text-green-400 border-r border-r-gray-500 px-2 py-1 md:px-3 md:py-2 cursor-pointer hover:bg-gray-900">24h Vol: $118.56B (42.12%)</span>
                </div>
                <div className="hidden md:flex gap-4 text-sm">
                    <span className='border-r border-r-gray-500 px-3 py-2 cursor-pointer hover:bg-gray-900'>Press Release</span>
                    <span className='border-r border-r-gray-500 px-3 py-2 cursor-pointer hover:bg-gray-900'>Advertise</span>
                    <span className='border-r border-r-gray-500 px-3 py-2 cursor-pointer hover:bg-gray-900 flex'><img src={assets.usa_flag_icon} alt="usa-flag" className='w-7' /> USD</span>
                    <span className='border-r border-r-gray-500 px-3 py-2 cursor-pointer hover:bg-gray-900'>EN</span>
                    <span className='border-r border-r-gray-500 px-3 py-2 cursor-pointer hover:bg-gray-900'>Sign In</span>
                    <button className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer">Get Started</button>
                </div>
            </div>
            {/* Main Nav */}
            <nav className="relative px-4 py-3 md:flex md:items-center md:justify-between">
                <div className="max-w-screen flex justify-between items-center">
                    <img src={assets.coincodex_logo} alt="" className='w-40 mr-3' />
                    <button className="md:hidden text-white" onClick={toggleMenu}>
                        {mobileOpen ? <IoIosClose size={20} /> : <IoMdMenu size={20} />}
                    </button>
                    <ul className="hidden md:flex gap-4 items-center">
                        {navItems.map((item) => (
                            <li key={item.title} className='relative'>
                                 <button onClick={() => item.hasDropdown && handleDropdown(item.title)} className='flex justify-center items-center py-1 px-2 gap-1 hover:text-blue-500 font-semibold text-xs'>
                                    {item.title} <span className={`${item.hasDropdown ? 'block': 'hidden'}`}><IoIosArrowDown /></span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className='hidden md:flex items-center justify-center cursor-pointer w-full'>
                        <input type="text" placeholder='Search for coins, ICOs, exchanges' className='border-l border-l-gray-500 w-full px-3 py-2' />
                        <IoMdSearch className='text-xl'></IoMdSearch>
                    </div>

                    {/* Desktop full width dropdown   */}
                    {activeDropdown && dropdownData[activeDropdown] && (
                        <div onClick={() => setActiveDropdown(null)} className='absolute left-0 top-full w-full z-50'>
                            {renderDropdown(activeDropdown)}
                        </div>
                    )}
                </div>

                {/* Mobile Dropdowns */}
                {mobileOpen && (
                    <div className='bg-gray-900 text-white px-4 md:hidden'>
                        {navItems.map((item) => (
                            <div key={item.title}>
                                <button onClick={() => item.hasDropdown ? handleMobileDropdown(item.title) : null} className='w-full text-left py-2 font-semibold border-b border-gray-700'>
                                    {item.title}
                                </button>
                                {item.hasDropdown && mobileDropdown === item.title && (
                                    <div className='pl-4 pb-4'>
                                        <p className='text-sm text-gray-300'>{dropdownData[item.title].title}</p>
                                        {dropdownData[item.title].items.map((item, index) => (
                                            <p key={index} className='text-sm py-1'>{item.label}</p>
                                        ))}
                                        <p className='mt-2 text-sm text-gray-300'>Popular Tools</p>
                                        {dropdownData[item.title].tools.map((item, index) => (
                                            <p key={index} className='text-sm py-1'>{item.label}</p>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Navbar