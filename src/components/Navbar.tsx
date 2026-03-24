import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Icon from '../assets/logo-black.svg';

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const handleMenuClick = () => {
        setIsOpen(false);
    }

    return (
        <nav className="fixed top-0 w-full z-50 ">

            <div className="max-w-7xl mx-auto flex p-[50px] justify-between items-center">
                {/* Brand logo */}
                <img src={Icon} className="w-[219.54px] h-[56px]" alt="brand-logo" />

                {/* Desktop view */}
                <div className="hidden md:flex items-center text-[20px] gap-10">
                    <a href="#about" className="hover:border-2 hover:border-primary-color hover:rounded-full hover:shadow-lg hover:p-2 transition-all duration-200"> About us </a>
                    <a href="#services"> Services </a>
                    <a href="#use"> Use Cases </a>
                    <a href="#pricing"> Pricing </a>
                    <a href="#blog"> Blog </a>
                    <button className="border-1 rounded-[14px] w-[231px] h-[68px]">Request a quote</button>
                </div>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X/> : <Menu />}</button>

            {/* Mobile view */}
            {isOpen && (
                <div className="md:hidden bg-brand-black border-t border-white/10 px-6 py-6 flex flex-col gap-6">
                    <a href="#about" onClick={handleMenuClick}>About us</a>
                    <a href="#services" onClick={handleMenuClick}>Services</a>
                    <a href="#use" onClick={handleMenuClick}>Use Cases</a>
                    <a href="#pricing" onClick={handleMenuClick}>Pricing</a>
                    <a href="#blog" onClick={handleMenuClick}>Blog</a>
                    <button>Request a quote</button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;