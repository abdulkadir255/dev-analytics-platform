import type { RootState } from "@/app/store"
import { Skeleton } from "@/components/ui/skeleton"
import { useGetRepoQuery } from "@/features/analytics/analyticsApi"
import { useSelector } from "react-redux"
import { motion } from "motion/react";
import Alert from "../Alert";
import { enterAnimation } from "@/animations";



const HeroSetion = () => {
  const { owner, repo } = useSelector(
    (state: RootState) => state.selectedRepo
  )

  const { data, isLoading, isError, error } = useGetRepoQuery({ owner, repo })

  if (isError) {
   return <Alert error={error}/>
  }

  return (
    <motion.div variants={enterAnimation} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex my-5 flex-col gap-2 items-center py-3 capitalize font-Google text-base lg:text-2xl">
      {isLoading ?
        <>
          <Skeleton className="h-[clamp(55px,6vw,100px)]  w-[clamp(55px,6vw,100px)] rounded-[50%]" />
          <Skeleton className="w-30 h-3" />
          <Skeleton className="w-70 h-3" />
        </> :
        <>
          <motion.div animate={{
            scale: [1, 1.1, 1],
          }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 1,
            }}>
            <img src={data?.owner.avatar_url} onError={(e) => {
              e.currentTarget.src = "/default-avatar.png";
            }} className="w-[clamp(55px,6vw,100px)] rounded-[50%] border-0" alt="Avtar Img" />
          </motion.div>
          <p>{data?.full_name} </p>
          <p className="text-(--text-muted) text-[.6em] text-center">{data?.description ?? "No description available."}</p>
        </>}

    </motion.div>
  )
}

export default HeroSetion
