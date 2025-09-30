const Footer = () => {
  return (
    <footer className="bg-muted py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div>
            <h4 className="text-xs sm:text-sm tracking-widest mb-3 sm:mb-4 uppercase">
              ABOUT US
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Careers</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Investor Relations</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Locations</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Press</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">meadowfork app</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">The Hex Bowl</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs sm:text-sm tracking-widest mb-3 sm:mb-4 uppercase">
              SOCIAL MEDIA
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Instagram</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Twitter</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">TikTok</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Spotify</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Facebook</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs sm:text-sm tracking-widest mb-3 sm:mb-4 uppercase">
              SUPPORT + SERVICES
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Contact Us</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Gift Cards</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Store</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs sm:text-sm tracking-widest mb-3 sm:mb-4 uppercase">
              LEGAL
            </h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Privacy Policy</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Terms of Use</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Your Privacy Choices</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">California Notice at Collection</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Accessibility Statement</a></li>
              <li><a href="#" className="text-xs sm:text-sm hover:opacity-70 transition-opacity">Consumer Health Data Notice</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-6 sm:pt-8 text-right">
          <p className="text-xs sm:text-sm text-muted-foreground">
            ©2025 meadowfork
          </p>
          <p className="text-xs text-muted-foreground mt-1.5 sm:mt-2">
            Meadowfork® and the Hex Bowl™ are trademarks of Meadowfork, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
