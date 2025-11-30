import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">VIGNANA GNANA VIKASA TRUST®</h3>
            <p className="text-gray-300 text-sm">
              Non profit oriented Group of dedicated professionals committed to serve 
              the cause of creating awareness in Science, Yoga and other useful knowledge streams.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Our Location</h4>
            <p className="text-gray-300 text-sm">
              Gavipuram Extension Hanumanthnagar<br />
              Bangalore, India 560019
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-300 text-sm">
              Phone: +91 9141229802
            </p>
            <div className="mt-4">
              <Link 
                href="https://facebook.com" 
                className="text-primary-400 hover:text-primary-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Vignana Gnana Vikasa Trust®. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

