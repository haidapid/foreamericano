export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white py-16 border-t border-zinc-900 relative z-10" id="contact">
      <div className="container mx-auto px-8 md:px-24 flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        
        <div>
          <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">Fore</h2>
          <p className="text-zinc-500 max-w-xs">Elevating your daily ritual with ethically sourced Indonesian coffee.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm uppercase tracking-widest font-medium">
          <div className="flex flex-col gap-4">
            <span className="text-zinc-600">Company</span>
            <a href="#" className="hover:text-zinc-300 transition-colors">About</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Locations</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Careers</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-zinc-600">Social</span>
            <a href="#" className="hover:text-zinc-300 transition-colors">Instagram</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Twitter</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Journal</a>
          </div>
        </div>

      </div>
      
      <div className="container mx-auto px-8 md:px-24 mt-24 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Fore Coffee. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
