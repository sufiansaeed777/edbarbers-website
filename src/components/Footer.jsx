/* ---------- Footer.jsx (replace your old file) ---------- */
export default function Footer() {
    return (
      <footer className="bg-brand-800 text-gray-400 mt-12">
        {/* ---------- TOP GRID ---------- */}
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-4 px-6 py-10">
          {/* shop info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">
              Ed's Barbers
            </h3>
            <address className="not-italic leading-relaxed">
              <a
                href="https://maps.google.com/?q=13+King+Street+Gravesend+DA12+2EB"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                13 King Street
                <br />
                Gravesend DA12 2EB
              </a>
            </address>
            <p className="mt-2">
              <a href="tel:+447938524219" className="hover:text-white">
                07938 524 219
              </a>
            </p>
          </div>
  
          {/* opening hours */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">
              Opening Hours
            </h3>
            <ul className="space-y-1">
              <li>Mon – Sat: 9 am – 7 pm</li>
              <li>Sun: 10 am – 4 pm</li>
            </ul>
          </div>
  
          {/* service areas */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">
              Service Areas
            </h3>
            <ul className="space-y-1">
              <li><a href="/locations/northfleet" className="hover:text-white">Northfleet Barbers</a></li>
              <li><a href="/locations/chalk" className="hover:text-white">Chalk Barbers</a></li>
              <li><span className="text-sm">Istead Rise</span></li>
              <li><span className="text-sm">Riverview Park</span></li>
            </ul>
          </div>

          {/* socials */}
          <div>
            <h3 className="text-lg font-semibold text-gray-200 mb-2">Follow Us</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://instagram.com/eds_barbers_gravesend"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  {/* Instagram glyph */}
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7.5 2C4.46 2 2 4.46 2 7.5v9C2 19.54 4.46 22 7.5 22h9c3.04 0 5.5-2.46 5.5-5.5v-9C22 4.46 19.54 2 16.5 2h-9Zm0 2h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9A3.5 3.5 0 0 1 7.5 4Zm4.5 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm5.25-.9a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1Z" />
                  </svg>
                  @eds_barbers_gravesend
                </a>
              </li>
  
              <li>
                <a
                  href="https://www.fresha.com/lvp/eds-barbers-king-street-ov003P"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Book on Fresha
                </a>
              </li>
              <li>
                <a
                  href="https://www.yell.com/biz/e-d-s-barber-shop-gravesend-9673956/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Find us on Yell
                </a>
              </li>
            </ul>
          </div>
        </div>
  
        {/* ---------- BOTTOM STRIP ---------- */}
        <div className="border-t border-brand-700 text-center text-sm py-4">
          <p>© {new Date().getFullYear()} Ed's Barbers. All rights reserved.</p>
          <p className="mt-2">
            Website created by{" "}
            <a 
              href="https://softeefi.co.uk" 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-300 hover:text-white underline"
            >
              Softeefi
            </a>
          </p>
        </div>
      </footer>
    );
  }
  