import type { RootState } from "@/app/store"
import { Skeleton } from "@/components/ui/skeleton"
import { useGetRepoQuery } from "@/features/analytics/analyticsApi"
import { useSelector } from "react-redux"

const HeroSetion = () => {
  const { owner, repo } = useSelector(
    (state: RootState) => state.selectedRepo
  )

  const { data, isLoading } = useGetRepoQuery({ owner, repo })


  return (
    <div className="flex my-5 flex-col gap-2 items-center py-3 capitalize font-Google text-base lg:text-2xl">
      {isLoading ?
        <>
            <Skeleton className="h-[clamp(55px,6vw,100px)]  w-[clamp(55px,6vw,100px)] rounded-[50%]" />
            <Skeleton className="w-30 h-3"/>
            <Skeleton className="w-70 h-3"/>
        </> :
        <>
          <img src={data?.owner.avatar_url} className="w-[clamp(55px,6vw,100px)]  shadow-white shadow-xl/10 rounded-[50%] border-0" alt="Avtar Img" />
          <p>{data?.full_name} </p>
          <p className="text-(--text-muted) text-[.6em] text-center">{data?.description}</p>
        </>}

    </div>
  )
}

export default HeroSetion
