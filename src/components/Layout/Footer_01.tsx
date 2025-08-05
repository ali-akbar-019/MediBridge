"use client"

import { Link } from "react-router-dom"
import {
    Facebook,
    Twitter,
    Linkedin,
    Mail,
    Phone,
    MapPin,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function Footer() {
    return (
        <footer className="bg-white text-muted-foreground border-t">
            <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Column 1: Brand */}
                <div>
                    <Link to="/" className="flex items-center gap-3 mb-4">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src="/logo_02.png" alt="MediBridge Logo" />
                            <AvatarFallback>MB</AvatarFallback>
                        </Avatar>
                        <span className="text-xl font-bold text-foreground">MediBridge</span>
                    </Link>
                    <p className="text-sm leading-relaxed max-w-xs">
                        Bridging the gap between patients and trusted medical care — online and offline.
                    </p>
                </div>

                {/* Column 2: Company Links */}
                <div>
                    <h4 className="text-base font-semibold text-foreground mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link to="/about" className="hover:text-foreground transition-colors">About Us</Link>
                        </li>
                        <li>
                            <Link to="/careers" className="hover:text-foreground transition-colors">Careers</Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
                        </li>
                        <li>
                            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Resources */}
                <div>
                    <h4 className="text-base font-semibold text-foreground mb-4">Resources</h4>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link to="/features" className="hover:text-foreground transition-colors">Features</Link>
                        </li>
                        <li>
                            <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
                        </li>
                        <li>
                            <Link to="/testimonials" className="hover:text-foreground transition-colors">Testimonials</Link>
                        </li>
                        <li>
                            <Link to="/support" className="hover:text-foreground transition-colors">Support</Link>
                        </li>
                    </ul>
                </div>

                {/* Column 4: Contact & Socials */}
                <div>
                    <h4 className="text-base font-semibold text-foreground mb-4">Contact</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>support@medibridge.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-primary" />
                            <span>+92 315 5071631</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>Islamabad, Pakistan</span>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <Button variant="ghost" size="icon" aria-label="Facebook">
                            <Facebook className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" aria-label="Twitter">
                            <Twitter className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" aria-label="LinkedIn">
                            <Linkedin className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <Separator className="my-6" />

            <div className="container px-6 pb-6 text-center text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} MediBridge. All rights reserved.
            </div>
        </footer>
    )
}
