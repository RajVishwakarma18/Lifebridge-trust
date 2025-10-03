import { Heart, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-8 w-8 text-green-500 fill-current" />
              <span className="text-xl font-bold text-white">Life Bridge Trust</span>
            </div>
            <p className="text-gray-400 mb-4">
              Bridging Lives, One Act of Kindness at a Time. We are committed to serving
              humanity through compassion and action.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Our Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Get Involved
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-400 transition-colors">
                  Donate Now
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">NFL Township Vikas Nagar Panipat Haryana 132103</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-sm">+91 82793137683 && +91 74968 86537</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-sm">mail.rajvishwakarma@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Life Bridge Trust. All rights reserved.</p>
          <p>Founded By Manit jain and Raj Vishwakarma</p>
        </div>
      </div>
    </footer>
  );
}
