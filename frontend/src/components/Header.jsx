import { Link } from "react-router-dom";

function Header() {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <Link
                    to="/"
                    className="text-2xl font-bold text-blue-600"
                >
                    SEO Audit Tool
                </Link>

                <Link
                    to="/"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    + New Audit
                </Link>

            </div>
        </header>
    );
}

export default Header;