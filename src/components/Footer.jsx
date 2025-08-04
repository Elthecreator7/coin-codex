import React from 'react'
import { FaRegEnvelope, FaApple, FaStar } from "react-icons/fa";
import { FaGooglePlay } from "react-icons/fa6";
import { assets } from '../assets/assets';

const Footer = () => {
    return (
        <footer className='bg-[#2a384b] text-gray-400 text-sm'>
            {/* Newsletter Section */}
            <section className="py-10 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-start gap-4">
                        <FaRegEnvelope className='text-8xl text-gray-700' />
                        <div>
                            <h2 className="text-white font-semibold text-3xl md:text-2xl mt-3">Get the latest cryptocurrency <br /> news directly in your inbox.</h2>
                        </div>
                    </div>
                    <button className="bg-blue-400 text-white px-6 py-3 rounded hover:bg-blue-600 text-lg font-semibold flex justify-center items-center gap-2 cursor-pointer">
                        <FaRegEnvelope></FaRegEnvelope>
                        Subscribe to Newsletter
                    </button>
                </div>
            </section>

            {/* Main Footer Links */}
            <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 border-b border-gray-600 px-6 pb-10">
                <div>
                    <h4 className="text-white font-semibold mb-4">Crypto</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Crypto Prices</li>
                        <li className='hover:underline cursor-pointer'>Crypto Predictions</li>
                        <li className='hover:underline cursor-pointer'>Crypto Exchanges</li>
                        <li className='hover:underline cursor-pointer'>Market Overview</li>
                        <li className='hover:underline cursor-pointer'>Crypto Sectors</li>
                        <li className='hover:underline cursor-pointer'>Gainers & Losers</li>
                        <li className='hover:underline cursor-pointer'>Trending Cryptos</li>
                        <li className='hover:underline cursor-pointer'>Undervalued Crypto</li>
                        <li className='hover:underline cursor-pointer'>New Cryptocurrency</li>
                        <li className='hover:underline cursor-pointer'>Historical Data</li>
                        <li className='hover:underline cursor-pointer'>dApp List</li>
                        <li className='hover:underline cursor-pointer'>Event Calendar</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Stocks</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Stock Prices</li>
                        <li className='hover:underline cursor-pointer'>Stock Forecasts</li>
                    </ul>
                    <h4 className="text-white font-semibold mt-6 mb-4">Forex</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Forex Rates</li>
                        <li className='hover:underline cursor-pointer'>Forex Forecasts</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Tools</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Portfolio</li>
                        <li className='hover:underline cursor-pointer'>Watchlist</li>
                        <li className='hover:underline cursor-pointer'>Crypto Alerts</li>
                        <li className='hover:underline cursor-pointer'>Crypto Profit Calculator</li>
                        <li className='hover:underline cursor-pointer'>Converter</li>
                        <li className='hover:underline cursor-pointer'>All Financial Tools</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Business</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Advertise</li>
                        <li className='hover:underline cursor-pointer'>Press Release</li>
                        <li className='hover:underline cursor-pointer'>For Media</li>
                        <li className='hover:underline cursor-pointer'>Crypto API</li>
                        <li className='hover:underline cursor-pointer'>Widgets</li>
                        <li className='hover:underline cursor-pointer'>Partners</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-semibold mb-4">Token Sales</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>All Token Sales</li>
                        <li className='hover:underline cursor-pointer'>ICO List</li>
                        <li className='hover:underline cursor-pointer'>IEO List</li>
                        <li className='hover:underline cursor-pointer'>STO List</li>
                        <li className='hover:underline cursor-pointer'>IDO List</li>
                        <li className='hover:underline cursor-pointer'>Parachain Auctions</li>
                    </ul>
                    <h4 className="text-white font-semibold mb-4">News</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>All News</li>
                        <li className='hover:underline cursor-pointer'>Best Crypto to Buy</li>
                        <li className='hover:underline cursor-pointer'>Best Hardware Wallets</li>
                        <li className='hover:underline cursor-pointer'>Best Crypto Exchanges</li>
                    </ul>
                </div>
            </div>

            {/* Support & Social */}
            <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 mt-10 px-6 text-sm">
                <div>
                    <h4 className="text-white font-semibold mb-4">Support</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Request Form</li>
                        <li className='hover:underline cursor-pointer' >Contact Support</li>
                        <li className='hover:underline cursor-pointer'>FAQ</li>
                        <li className='hover:underline cursor-pointer'>Terms of Use</li>
                        <li className='hover:underline cursor-pointer'>Privacy Policy</li>
                        <li className='hover:underline cursor-pointer'>Disclaimer</li>
                    </ul>
                </div>
                 <div>
                    <h4 className="text-white font-semibold mb-4">Follow</h4>
                    <ul className="space-y-2">
                        <li className='hover:underline cursor-pointer'>Facebook</li>
                        <li className='hover:underline cursor-pointer'>X (Former Twitter)</li>
                        <li className='hover:underline cursor-pointer'>Telegram</li>
                        <li className='hover:underline cursor-pointer'>LinkedIn</li>
                        <li className='hover:underline cursor-pointer'>Youtube</li>
                        <li className='hover:underline cursor-pointer'>TikTok</li>
                    </ul>
                </div>
                <div className="col-span-2 md:col-span-1 flex flex-col items-start justify-start">
                    <img src={assets.coincodex_dark_small} alt="coin" className='h-8 mb-4' />
                    <p className="text-sm text-gray-400 mb-2">CoinCodex tracks 42,000+ cryptocurrencies on 400+ exchanges, offering live prices, price predictions, and financial tools for crypto, stocks, and forex traders.</p>
                    <p className="text-xs text-gray-500 mt-4">© 2025 CoinCodex. All rights reserved.</p>
                </div>
            </div>

            {/* App Promo */}
            <section className='px-6 py-10 mt-10 border-t border-gray-600'>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                    <div>
                        <h2 className="text-2xl font-semibold mb-2 text-white">The CoinCodex Cryptocurrency Price Tracker</h2>
                        <p className="text-gray-300 mb-4">Track over 42,000 crypto prices in real-time with ease.</p>
                        <div className="flex gap-4">
                            <button className="bg-blue-400 px-4 py-2 flex items-center justify-center cursor-pointer text-white gap-2 rounded-md">
                                <FaGooglePlay className='text-lg text-white' />
                                Available on Google play
                            </button>
                             <button className="bg-blue-400 px-4 py-2 flex items-center justify-center cursor-pointer text-white gap-2 rounded-md">
                                <FaApple className='text-lg text-white' />
                                Available on App Store
                            </button>
                        </div>
                        <div className="mt-3 flex gap-2 items-start">
                            <FaStar className='text-[#ffc548]'></FaStar>
                            <FaStar className='text-[#ffc548]'></FaStar>
                            <FaStar className='text-[#ffc548]'></FaStar>
                            <FaStar className='text-[#ffc548]'></FaStar>
                            <FaStar className='text-[#ffc548]'></FaStar>

                            <p className="text-xs text-gray-500">4.7 • 5,000+ Ratings</p>
                        </div>
                    </div>
                    <img src={assets.app_logo} alt="App prev"  />
                </div>
            </section>
        </footer>
    )
}

export default Footer