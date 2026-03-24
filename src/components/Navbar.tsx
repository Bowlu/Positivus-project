import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const handleMenuClick = () => {
        setIsOpen(false);
    }

    return (
        <nav className="fixed top-0 w-full z-50 ">

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X/> : <Menu />}</button>

            {/* Mobile view */}
            {isOpen && (
                <div className="md:hidden bg-brand-black border-t border-white/10 px-6 py-6 flex flex-col gap-6">
                    <a href="about">About us</a>
                    <a href="Services">Services</a>
                    <a href="Use Cases">Use Cases</a>
                    <a href="Pricing">Pricing</a>
                    <a href="Blog">Blog</a>
                    <button>Request a quote</button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;