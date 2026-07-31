import type { RootState } from "@/app/store"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { useGetContriButionDataQuery } from "@/features/analytics/analyticsApi"
import { useSelector } from "react-redux"
import { motion } from "motion/react"
import { enterAnimation } from "@/animations"
import Alert from "../Alert"


const Contributions = () => {

    const { owner, repo } = useSelector(
        (state: RootState) => state.selectedRepo
    )

    const { data, isLoading, isError, error } = useGetContriButionDataQuery({ owner, repo }, {
        skip: !owner || !repo,
    })

    if (isLoading) return;

    if (isError) return <Alert error={error} />

    if (data?.length === 0) {
        return null;
    }
    return (
        <motion.div variants={enterAnimation} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h1 className="mt-10 py-10 text-center font-RobotoCondensed  text-lg md:text-4xl  tracking-[.1rem] ">ContriButions</h1>
            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full max-w-6xl mx-auto px-12"
            >
                <CarouselContent className="-ml-4">
                    {data?.map((items) => {
                        return <CarouselItem key={items.id} className="pl-4 basis-1/2 sm:basis-1/3 lg:basis-1/4">
                            <div className="rounded-xl gap-1 items-center py-3 shadow-sm flex flex-col hover:shadow-lg transition-all duration-300">
                                <motion.div onClick={() => window.open(items.html_url)} whileHover={{ scale: 1.1 }} transition={{ duration: .2, ease: "easeInOut", }} className="w-[50%] md:w-[40%] lg:w-[50%]"><img className="rounded-[50%] cursor-pointer" src={items.avatar_url} alt="" /></motion.div>
                                <h1 className="font-RobotoCondensed text-xs md:text-base">Name : <p className="inline underline ">{items.login}</p></h1>
                                <p className="font-Kameron text-[.6rem] md:text-[.9rem] text-center text-(--text-secondary)">Total Commits by User : {items.contributions}</p>
                            </div>
                        </CarouselItem>
                    })}
                </CarouselContent>

                <CarouselPrevious className="left-0 hover:border-0 border-(--text-primery) bg-transparent md:p-5 cursor-pointer" />
                <CarouselNext className="right-0 hover:border-0 border-(--text-primery) bg-transparent md:p-5 cursor-pointer" />
            </Carousel>
        </motion.div>
    )
}

export default Contributions
