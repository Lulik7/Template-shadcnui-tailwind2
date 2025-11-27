import {Button} from "@/components/ui/button.jsx";

const Hero = () => {
    return (
        <>
            <div className="">
                <div className="grid grid-cols-2 gap-4">
                    <div className="">
                        <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
                        <p className="mb-6">Discover amazing content and connect with a vibrant community.</p>
                        <Button >Get Started</Button>

                    </div>
                    <div className="">
                        <img src="/hero-image.jpg" alt="Hero Image" width={500} height={300} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero;