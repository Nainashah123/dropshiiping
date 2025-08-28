import { useState, useEffect } from 'react'
import { Clock, CheckCircle, Star, Gift, Users, TrendingUp, ShoppingCart, Zap, Target, Mail, Calculator, Store, Crown, X, ArrowRight } from 'lucide-react'

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const [showPopup, setShowPopup] = useState(true)
  const [currentPurchaseIndex, setCurrentPurchaseIndex] = useState(0)
  const [recentPurchases] = useState([
    { name: "Ankit Saxena", location: "Odisha", time: "2 hours ago" },
    { name: "Priya Patel", location: "Mumbai", time: "15 minutes ago" },
    { name: "Rahul Sharma", location: "Delhi", time: "1 hour ago" },
    { name: "Neha Singh", location: "Bangalore", time: "30 minutes ago" },
    { name: "Vikram Mehta", location: "Chennai", time: "5 minutes ago" },
    { name: "Sneha Reddy", location: "Hyderabad", time: "8 minutes ago" },
    { name: "Arjun Kapoor", location: "Pune", time: "12 minutes ago" },
    { name: "Kavya Iyer", location: "Kolkata", time: "18 minutes ago" },
    { name: "Rohan Malhotra", location: "Ahmedabad", time: "22 minutes ago" },
    { name: "Zara Khan", location: "Jaipur", time: "25 minutes ago" },
    { name: "Aditya Verma", location: "Lucknow", time: "28 minutes ago" },
    { name: "Ishita Gupta", location: "Chandigarh", time: "32 minutes ago" }
  ])

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const target = new Date().getTime() + (7 * 24 * 60 * 60 * 1000) // 7 days from now
      const difference = target - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Cycle through different purchase notifications every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPurchaseIndex((prev) => (prev + 1) % recentPurchases.length)
    }, 3000)

    return () => clearInterval(timer)
  }, [recentPurchases.length])

  // Auto-hide popup after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(false)
    }, 30000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Ticker Header */}
      <header className="bg-gray-900 text-white py-3 sticky top-0 z-50 overflow-hidden">
        <div className="ticker-container">
          <div className="ticker-content">
            <span className="ticker-item">🚨 LIMITED TIME OFFER - 90% OFF - GET NOW! 🚨</span>
            <span className="ticker-item">🔥 3000+ WINNING PRODUCTS - ONLY ₹189 INSTEAD OF ₹999 🔥</span>
            <span className="ticker-item">⚡ INSTANT ACCESS - ZERO TO 1 LAKH/DAY IN 7 DAYS ⚡</span>
            <span className="ticker-item">🎁 FREE BONUSES WORTH ₹20,000 - LIMITED TIME ONLY 🎁</span>
            <span className="ticker-item">💎 PREMIUM SHOPIFY TEMPLATES - WORTH ₹15,000 💎</span>
            <span className="ticker-item">🚀 5000+ SUPPLIERS LIST - SCALE YOUR BUSINESS FAST 🚀</span>
            <span className="ticker-item">📱 MOBILE OPTIMIZED - WORKS ON ALL DEVICES 📱</span>
            <span className="ticker-item">🌟 98% SUCCESS RATE - JOIN 5000+ HAPPY CUSTOMERS 🌟</span>
          </div>
        </div>
      </header>

      {/* Purchase Notification Popup */}
      {showPopup && (
        <div className="fixed bottom-32 right-4 z-50 max-w-sm">
          <div 
            className="bg-white rounded-lg shadow-2xl p-4 border border-gray-200 transform transition-all duration-500 animate-pulse"
            style={{
              animation: 'slideInRight 0.5s ease-out'
            }}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <p className="text-sm text-gray-800">
                  <span className="font-semibold">{recentPurchases[currentPurchaseIndex].name}</span> from {recentPurchases[currentPurchaseIndex].location} purchased{" "}
                  <span className="font-semibold text-indigo-600">"3000+ Winning Dropshipping Bundle"</span> for ₹189/- {recentPurchases[currentPurchaseIndex].time}
                </p>
              </div>
              <button 
                onClick={() => setShowPopup(false)}
                className="ml-3 text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-red-500 text-white inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6">
            🚨 Limited Time Offer – 90% OFF! – Get Now! 🚨
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            3000+ Dropshipping{' '}
            <span className="text-indigo-600">Winning Products</span>
          </h1>

          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              UNLOCK 3000+ UNTAPPED WINNING PRODUCTS WITH READY-TO-USE VIDEO ADS AND INTEREST TARGETING
            </h2>
            
            <div className="text-center mb-8">
              <div className="text-4xl md:text-6xl font-bold text-red-600 mb-2">ACT NOW</div>
              <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">AND DOMINATE THE MARKET!</div>
            </div>

            {/* Countdown Timer */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="text-center">
                <div className="bg-indigo-600 text-white text-3xl md:text-4xl font-bold py-3 px-4 rounded-lg">
                  {timeLeft.days.toString().padStart(2, '0')}
                </div>
                <div className="text-gray-600 mt-2">Days</div>
              </div>
              <div className="text-center">
                <div className="bg-indigo-600 text-white text-3xl md:text-4xl font-bold py-3 px-4 rounded-lg">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </div>
                <div className="text-gray-600 mt-2">Hours</div>
              </div>
              <div className="text-center">
                <div className="bg-indigo-600 text-white text-3xl md:text-4xl font-bold py-3 px-4 rounded-lg">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </div>
                <div className="text-gray-600 mt-2">Minutes</div>
              </div>
              <div className="text-center">
                <div className="bg-indigo-600 text-white text-3xl md:text-4xl font-bold py-3 px-4 rounded-lg">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                <div className="text-gray-600 mt-2">Seconds</div>
              </div>
            </div>

            <div className="text-center">
              <button className="bg-red-600 hover:bg-red-700 text-white text-2xl md:text-3xl font-bold py-4 px-12 rounded-full transform hover:scale-105 transition-all duration-200 shadow-xl">
                BUY NOW AT JUST ₹189/-
              </button>
              <div className="mt-4 text-gray-500 line-through text-xl">~~₹999~~</div>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              🎥 Watch How This Bundle Transforms Your Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See real demonstrations of winning products, store setups, and marketing strategies that generate ₹1 Lakh+ daily
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Video Player */}
            <div className="relative">
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-red-700 transition-colors cursor-pointer">
                      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-lg font-semibold">Click to Watch Demo</p>
                    <p className="text-gray-400 text-sm">5:32 min video</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">🎬 Product Demo • Store Setup • Marketing Tips</p>
              </div>
            </div>

            {/* Video Content List */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-600 font-bold text-lg">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Winning Product Selection</h3>
                  <p className="text-gray-600">Learn how to identify high-converting products that generate ₹50,000+ daily revenue</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold text-lg">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Shopify Store Setup</h3>
                  <p className="text-gray-600">Step-by-step guide to create a professional store that converts visitors into customers</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-bold text-lg">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Facebook Ads Strategy</h3>
                  <p className="text-gray-600">Master the art of targeting and creating ads that generate 300%+ ROI</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold text-lg">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Scaling Techniques</h3>
                  <p className="text-gray-600">Advanced strategies to scale from ₹10,000 to ₹1 Lakh+ daily revenue</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Premium Templates & Resources Worth <span className="text-indigo-600">₹50,000+</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get access to professionally designed templates that will make your business look premium and trustworthy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Shopify Templates */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl border-2 border-blue-200 text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Store className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">200+ Shopify Templates</h3>
              <div className="text-4xl font-bold text-blue-600 mb-2">₹15,000</div>
              <div className="text-gray-600 mb-6">Worth</div>
              <ul className="text-left space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">High-converting product pages</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Mobile-optimized designs</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Premium checkout flows</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">SEO-optimized structure</span>
                </li>
              </ul>
            </div>

            {/* WordPress Themes */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-2xl border-2 border-green-200 text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Crown className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">100+ WordPress Themes</h3>
              <div className="text-4xl font-bold text-green-600 mb-2">₹12,000</div>
              <div className="text-gray-600 mb-6">Worth</div>
              <ul className="text-left space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Blog & magazine layouts</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">E-commerce ready</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Customizable widgets</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Fast loading speed</span>
                </li>
              </ul>
            </div>

            {/* 3D Icons & Graphics */}
            <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-8 rounded-2xl border-2 border-purple-200 text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">500+ 3D Icons & Graphics</h3>
              <div className="text-4xl font-bold text-purple-600 mb-2">₹8,000</div>
              <div className="text-gray-600 mb-6">Worth</div>
              <ul className="text-left space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">High-quality 3D renders</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Multiple file formats</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Commercial license</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Easy customization</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Additional Resources */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-indigo-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Plus These Additional Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-2">Social Media Templates</div>
                <div className="text-gray-600 text-sm">Instagram, Facebook, TikTok</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-2">Email Templates</div>
                <div className="text-gray-600 text-sm">High-converting sequences</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="w-8 h-8 text-white" />
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-2">Landing Pages</div>
                <div className="text-gray-600 text-sm">Sales & squeeze pages</div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-2">Ad Creatives</div>
                <div className="text-gray-600 text-sm">Facebook & Google ads</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Preview Section - Selected Templates */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              🎨 Live Preview - Selected Templates
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how your store will look with these premium templates. Each design is optimized for maximum conversions
            </p>
          </div>

          {/* Template Preview Tabs */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-colors">
                Fashion Store
              </button>
              <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition-colors">
                Electronics
              </button>
              <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition-colors">
                Home & Garden
              </button>
              <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-300 transition-colors">
                Health & Beauty
              </button>
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Product Card 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ShoppingCart className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Product Image</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                  HOT
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Wireless Earbuds Pro</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">(127 reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-indigo-600">₹1,299</div>
                  <div className="text-sm text-gray-500 line-through">₹2,999</div>
                </div>
                <button className="w-full mt-3 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Product Image</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                  NEW
                </div>
                </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Smart Fitness Watch</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">(89 reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-green-600">₹2,499</div>
                  <div className="text-sm text-gray-500 line-through">₹4,999</div>
                </div>
                <button className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-purple-100 to-violet-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Gift className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Product Image</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                  SALE
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Portable Bluetooth Speaker</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">(156 reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-purple-600">₹899</div>
                  <div className="text-sm text-gray-500 line-through">₹1,799</div>
                </div>
                <button className="w-full mt-3 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 4 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-red-100 to-rose-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Product Image</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                  TRENDING
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">LED Strip Lights Kit</h3>
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">(203 reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-red-600">₹599</div>
                  <div className="text-sm text-gray-500 line-through">₹1,199</div>
                </div>
                <button className="w-full mt-3 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* Store Features Preview */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Store Features That Convert</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-indigo-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">High-Converting Design</h4>
                <p className="text-gray-600">Optimized layouts that guide visitors to purchase</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Fast Loading Speed</h4>
                <p className="text-gray-600">Lightning-fast performance for better SEO</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Mobile Optimized</h4>
                <p className="text-gray-800">Perfect experience on all devices</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Solution Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Struggling to Succeed in Dropshipping?{' '}
              <span className="text-indigo-600">Here's Your Solution!</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Access to Over 3000 Winning Products</h3>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">From Zero to 1 Lakh/Day in 7 Days</h3>
            </div>

            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Store className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Custom Shopify Store Setup</h3>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Access to over 5000+ Dropshipping Suppliers</h3>
            </div>

            <div className="text-center p-6">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Shopify Themes and Templates</h3>
            </div>

            <div className="text-center p-6">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tools to Identify Winning Products and Profit/Loss Calculator</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Use Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Who Can Leverage This Kit for Success?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Experienced Dropshippers */}
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-dashed border-yellow-400 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-yellow-600 mb-4">Experienced Dropshippers</h3>
                <p className="text-gray-700 text-lg leading-relaxed">High-converting products and ready-made marketing materials to streamline operations and maximize profits</p>
              </div>
            </div>

            {/* Shopify Store Owners */}
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-dashed border-yellow-400 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-yellow-600 mb-4">Shopify Store Owners</h3>
                <p className="text-gray-700 text-lg leading-relaxed">Attract more customers and find your winning product with proven strategies and effective ads</p>
              </div>
            </div>

            {/* E-Commerce Entrepreneurs */}
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-dashed border-yellow-400 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm-1 14H5c-.55 0-1-.45-1-1V8h16v9c0 .55-.45 1-1 1z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-yellow-600 mb-4">E-Commerce Entrepreneurs</h3>
                <p className="text-gray-700 text-lg leading-relaxed">Expand your product range and boost sales without extensive market research</p>
              </div>
            </div>

            {/* Struggling Dropshippers */}
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-dashed border-yellow-400 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95zM12 19c-3.87 0-7-3.13-7-7 0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95 0 5.52 4.47 10 9.99 10 3.31 0 6.24-1.61 8.06-4.09l-2.6-1.53C16.17 17.98 14.21 19 12 19z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-yellow-600 mb-4">Struggling Dropshippers</h3>
                <p className="text-gray-700 text-lg leading-relaxed">Find your first winning product and scale it profitably</p>
              </div>
            </div>

            {/* Digital Marketers */}
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-dashed border-yellow-400 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-yellow-600 mb-4">Digital Marketers</h3>
                <p className="text-gray-700 text-lg leading-relaxed">Save your time & effort with ready-made video ads & Facebook targeting</p>
              </div>
            </div>

            {/* Side Hustlers */}
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-2 border-dashed border-yellow-400 hover:border-yellow-300 transition-all duration-300 hover:scale-105">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-yellow-600 mb-4">Side Hustlers</h3>
                <p className="text-gray-700 text-lg leading-relaxed">Quickly test new products & scale your online business</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonuses Section */}
      <section id="bonuses" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              🎁 Unlock Bonuses Worth ₹20,000/-
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg border-2 border-blue-200">
              <div className="text-center">
                <Gift className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 1</h3>
                <p className="text-gray-600 text-sm">Zero to 1 Lakh/Day in 7 Days</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg border-2 border-green-200">
              <div className="text-center">
                <Store className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 2</h3>
                <p className="text-gray-600 text-sm">Custom Made Shopify Store</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-lg border-2 border-purple-200">
              <div className="text-center">
                <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 3</h3>
                <p className="text-gray-600 text-sm">5000+ Dropshipping Suppliers List</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-100 p-6 rounded-lg border-2 border-yellow-200">
              <div className="text-center">
                <Crown className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 4</h3>
                <p className="text-gray-600 text-sm">500+ Premium Shopify Themes & Templates</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-rose-100 p-6 rounded-lg border-2 border-red-200">
              <div className="text-center">
                <Calculator className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 5</h3>
                <p className="text-gray-600 text-sm">Winning product finder + Profit/Loss Calculator</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-blue-100 p-6 rounded-lg border-2 border-indigo-200">
              <div className="text-center">
                <Target className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 6</h3>
                <p className="text-gray-600 text-sm">7 Techniques to Minimize Your Facebook Ads Cost</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-100 p-6 rounded-lg border-2 border-emerald-200">
              <div className="text-center">
                <Mail className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 7</h3>
                <p className="text-gray-600 text-sm">How to generate sales with Email Marketing</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-50 to-purple-100 p-6 rounded-lg border-2 border-violet-200">
              <div className="text-center">
                <Zap className="w-12 h-12 text-violet-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Bonus 8</h3>
                <p className="text-gray-600 text-sm">Chat-GPT prompts for killer product descriptions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              HEAR IT FROM OUR HAPPY CUSTOMERS!
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">
                "This bundle completely transformed my dropshipping business! I went from struggling to making ₹50,000+ per day in just 2 weeks. The winning products list is pure gold!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  RK
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Rahul Kumar</div>
                  <div className="text-sm text-gray-600">Delhi, India</div>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">
                "The Facebook ads strategies in this bundle saved me thousands on ad spend. My conversion rate went up by 300% and I'm now scaling to ₹1 lakh+ daily!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  SP
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Priya Sharma</div>
                  <div className="text-sm text-gray-600">Mumbai, India</div>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">
                "As a beginner, this was exactly what I needed. The step-by-step guide and ready-made store setup helped me launch my first profitable store in just 3 days!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  AM
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Amit Mehta</div>
                  <div className="text-sm text-gray-600">Bangalore, India</div>
                </div>
              </div>
            </div>

            {/* Review 4 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">
                "The supplier list alone is worth 10x the price! I found reliable suppliers and my profit margins increased from 20% to 65%. This bundle is a game-changer!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  NS
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Neha Singh</div>
                  <div className="text-sm text-gray-600">Pune, India</div>
                </div>
              </div>
            </div>

            {/* Review 5 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">
                "I was spending hours on product research. Now with the winning product finder, I can identify profitable products in minutes. My business has grown 500%!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  VK
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Vikram Kaur</div>
                  <div className="text-sm text-gray-600">Chennai, India</div>
                </div>
              </div>
            </div>

            {/* Review 6 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              <p className="text-gray-700 mb-4">
                "The email marketing templates and ChatGPT prompts helped me create compelling product descriptions. My sales increased by 400% in the first month!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                  RS
                </div>
                <div>
                  <div className="font-semibold text-gray-800">Rajesh Soni</div>
                  <div className="text-sm text-gray-600">Hyderabad, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 text-center">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">5000+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">₹2Cr+</div>
                <div className="text-gray-600">Revenue Generated</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            UNLOCK EVERYTHING AT JUST ₹189/-
          </h2>
          
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="text-center">
              <div className="bg-white text-indigo-600 text-2xl md:text-3xl font-bold py-3 px-4 rounded-lg">
                {timeLeft.days.toString().padStart(2, '0')}
              </div>
              <div className="text-white mt-2">Days</div>
            </div>
            <div className="text-center">
              <div className="bg-white text-indigo-600 text-2xl md:text-3xl font-bold py-3 px-4 rounded-lg">
                {timeLeft.hours.toString().padStart(2, '0')}
              </div>
              <div className="text-white mt-2">Hours</div>
            </div>
            <div className="text-center">
              <div className="bg-white text-indigo-600 text-2xl md:text-3xl font-bold py-3 px-4 rounded-lg">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </div>
              <div className="text-white mt-2">Minutes</div>
            </div>
            <div className="text-center">
              <div className="bg-white text-indigo-600 text-2xl md:text-3xl font-bold py-3 px-4 rounded-lg">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </div>
              <div className="text-white mt-2">Seconds</div>
            </div>
          </div>

          <button className="bg-red-600 hover:bg-red-700 text-white text-2xl md:text-3xl font-bold py-4 px-12 rounded-full transform hover:scale-105 transition-all duration-200 shadow-xl">
            GET EVERYTHING AT JUST ₹189/-
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            Copyrights @2025 SML Digital | All Rights Reserved
          </p>
          <p className="text-gray-500 text-sm">
            This site is not affiliated with or endorsed by Facebook™. FACEBOOK™ is a trademark of FACEBOOK™, Inc.
          </p>
        </div>
      </footer>

      {/* Sticky Footer with Countdown */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        {/* Top Bar */}
        <div className="bg-gray-900 text-white py-2 px-4">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="text-sm">Today Offer Only</div>
            <div className="flex items-center space-x-2">
              <div className="bg-yellow-400 text-gray-900 p-1 rounded-full">
                <ArrowRight className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium">Instant Access</span>
            </div>
          </div>
        </div>
        
        {/* Main Sticky Footer */}
        <div className="bg-red-600 text-white py-4 px-4">
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="text-lg font-bold">Today Offer Only</div>
            
            {/* Countdown Timer */}
            <div className="flex space-x-2">
              <div className="bg-white text-red-600 rounded-lg px-3 py-2 text-center min-w-[60px]">
                <div className="text-xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-xs">Hours</div>
              </div>
              <div className="bg-white text-red-600 rounded-lg px-3 py-2 text-center min-w-[60px]">
                <div className="text-xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-xs">Minutes</div>
              </div>
              <div className="bg-white text-red-600 rounded-lg px-3 py-2 text-center min-w-[60px]">
                <div className="text-xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-xs">Seconds</div>
              </div>
            </div>
            
            {/* CTA Button */}
            <button className="bg-gradient-to-r from-orange-400 to-yellow-400 hover:from-orange-500 hover:to-yellow-500 text-white font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-200">
              Get Now
            </button>
          </div>
        </div>
      </div>

      {/* Bottom padding to prevent content from being hidden behind sticky footer */}
      <div className="h-32"></div>
    </div>
  )
}

export default App
