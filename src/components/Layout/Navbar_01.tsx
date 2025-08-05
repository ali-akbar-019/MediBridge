
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { Link } from "react-router-dom"

const navLinks = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "About", to: "/about" },
    { label: "Testimonials", to: "/testimonials" },
    { label: "Pricing", to: "/pricing" },
    { label: "Contact", to: "/contact" },
]

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full bg-white/40 backdrop-blur-xl shadow-md">
            <nav className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link to="#" className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <img src="/logo_02.png" alt="" className="w-10" />  MediBridge
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="text-sm font-medium text-foreground hover:underline"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {/* <Button variant="default" className="bg-primary text-primary-foreground">
                        Login
                    </Button> */}
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="bg-background text-foreground p-5">
                            <div className="flex flex-col space-y-4 mt-6">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        className="text-base font-medium hover:underline"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                {/* <Button className="bg-primary text-primary-foreground w-full">
                                    Login
                                </Button> */}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    )
}

