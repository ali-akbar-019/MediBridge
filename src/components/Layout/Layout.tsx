import type { ReactNode } from "react"
import Navbar from "./Navbar_01"
import Footer from "./Footer_01"

const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex min-h-screen flex-col ">

            <Navbar />
            <div className="flex-1">
                {children}

            </div>
            <Footer />
        </div>
    )
}

export default Layout