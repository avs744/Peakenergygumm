export default function Footer() {
    return (
      <footer className="bg-black border-t border-white/10 text-white py-16 px-6 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.svg" alt="Peak Energy Gum" className="h-10 w-auto" />
            </div>
            <p className="text-gray-400 text-sm">
              High-performance energy gum engineered for ultimate focus. Bypass the crash.
            </p>
          </div>
  
          <div>
            <h4 className="font-semibold mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Peak Mint</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cinnamon Surge</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Variety Pack</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
            </ul>
          </div>
  
          <div>
            <h4 className="font-semibold mb-4 uppercase tracking-wider text-sm">Science</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sublingual Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ingredients</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clinical Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
  
          <div>
            <h4 className="font-semibold mb-4 uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} PEAK Energy. All rights reserved.
        </div>
      </footer>
    );
  }
