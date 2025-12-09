import Image from "next/image";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 px-6 py-5 lg:px-12">
            <div className="max-w-7xl mx-auto flex items-center justify-center">

                {/* Logo Center */}
                <div className="shrink-0">
                    <Image
                        src="/images/logo.png"
                        alt="Samoto Logo"
                        width={300}
                        height={40}
                        className="object-contain"
                        priority
                    />
                </div>

            </div>
        </header>
    );
}
