function Footer() {
    return (
      <footer className="bg-gray-800 text-white mt-20 sticky-bottom">
        <div className="mx-auto px-10 mr-2 ml-2 py-10 flex align-center justify-evenly gap-10">
  
          <div>
            <h2 className="text-xl font-semibold">Other Branch</h2>
            <p className="mt-3 text-gray-400">Branch 1</p>
            <p className="mt-3 text-gray-400">Branch 2</p>
            <p className="mt-3 text-gray-400">Branch 3</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Home</li>
              <li>Restaurants</li>
              <li>Contact</li>
              <li>About</li>
            </ul>
          </div>
  
          <div>
            <h3 className="text-xl font-semibold mb-3">Contact</h3>
            <p className="text-gray-400">Email: support@foodhub.com</p>
            <p className="text-gray-400">Phone: +91 98765 43210</p>
            <p className="text-gray-400">Insta: _foodhub_</p>

          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Learn More</h3>
            <p className="text-gray-400 indent-2">www.foodhub.in</p>

          </div>
  
        </div>

        <div className="border-t border-gray-700 text-center py-4 text-gray-400">
          © 2025 FoodHub. All rights reserved.
        </div>
      </footer>
    );
  }
  
  export default Footer;