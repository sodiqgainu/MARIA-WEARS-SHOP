import React from 'react'

const Nav = ({cartAdded, setIsCartOpen, isCartOpen}) => {
return (
    <nav className='flex max-w-6xl w-[90%] mx-auto items-center justify-between p-4 border-b border-gray-700'>
            <div>
                    <svg
                            width="40"
                            height="40"
                            viewBox="0 0 48 48"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-label="App Logo"
                            style={{ display: 'block', color: 'currentColor' }}
                    >
                            <defs>
                                    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
                                            <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
                                            <stop offset="100%" stopColor="currentColor" stopOpacity="0.4" />
                                    </linearGradient>
                            </defs>
                            <circle cx="24" cy="24" r="22" fill="url(#accent)" />
                            <g transform="translate(8 10)" stroke="currentColor" strokeWidth="2" fill="none">
                                    <path d="M2 2h6l2.5 14h16l3-10H10" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="14" cy="26" r="2.5" fill="currentColor" />
                                    <circle cx="26" cy="26" r="2.5" fill="currentColor" />
                            </g>
                            <text
                                    x="24"
                                    y="45"
                                    textAnchor="middle"
                                    fill="currentColor"
                                    fontSize="8"
                                    fontWeight="600"
                                    style={{ letterSpacing: '0.5px' }}
                            >
                                    Simple Cart
                            </text>
                    </svg>
            </div>

            <div className='flex items-center space-x-5' >
                    <h2 className='font-bold text-xl'>Contact</h2>
                {/* cart icon button  */}
                    <button className='cursor-pointer relative' onClick={() => setIsCartOpen(!isCartOpen)}>
                            <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-label="Cart"
                            >
                                    <path
                                            d="M3 3h2l2.4 10.8a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 7H7.4"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                    />
                                    <circle cx="9.5" cy="19.5" r="1.5" fill="currentColor" />
                                    <circle cx="17.5" cy="19.5" r="1.5" fill="currentColor" />
                            </svg>

                            <span className='absolute -top-3 right-0 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
                                    {cartAdded}
                            </span>
                    </button>
            </div>

    </nav>
)
}

export default Nav