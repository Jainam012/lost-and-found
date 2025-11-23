export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-3">About</h3>
            <p className="text-sm text-muted-foreground">
              Helping reunite people with their lost belongings through our community platform.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/" className="hover:text-foreground transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/browse" className="hover:text-foreground transition">
                  Browse Items
                </a>
              </li>
              <li>
                <a href="/report" className="hover:text-foreground transition">
                  Report Item
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Contact</h3>
            <p className="text-sm text-muted-foreground">
              Email: support@lostandfound.com
              <br />
              Phone: (555) 123-4567
            </p>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Lost & Found Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
