const Footer = () => {
  return (
    <footer className="border-t border-border mt-12 py-8">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AnimeTime. All rights reserved.</p>
        <p className="text-xs mt-2">
          Powered by <a href="https://jikan.moe" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Jikan API</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
