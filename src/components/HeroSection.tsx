
import Link from "next/dist/client/link";
import { Spotlight } from "./ui/Spotlight";
import { Button } from "./ui/moving-border";
//import { cn } from "@/lib/utils";



function HeroSection() {
    return (
        <div className="h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0"
        >
            {/* <div
                className={cn(
                    "pointer-events-none absolute inset-0 [background-size:40px_40px] select-none",
                    "[background-image:linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)]",
                )}
            /> */}
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />
            <div className="p-4 relative z-10 w-full text-center">
                <h1 className="mt-20 md:mt-0 rext-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-400">Master the Art of Music</h1>
                <p className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto">
                    Dive into the world of music and unlock your potential. Whether you're a beginner or looking to refine your skills, join us today!
                </p>

                <div>
                <Link href={"/courses"}>
                    <Button
                        borderRadius="1.75rem"
                        className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800"
                    >
                        Explore Courses
                    </Button>
                    </Link>
                </div>
                {/* <div className="mt-6">
                    <Link href = {"/courses"} className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">Explore Courses</Link>
                </div> */}
            </div>
        </div>
    )
}

export default HeroSection;