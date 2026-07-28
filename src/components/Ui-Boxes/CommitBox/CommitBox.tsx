import IconBox from "@/components/IconBox"
import { faCalendar, faCodeCommit, faFilter, faPen, faTachometerAverage, faTrophy } from "@fortawesome/free-solid-svg-icons"
import CommitGraph from "./CommitGraph"
import CommitInfo from "./CommitInfo"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useGetStatesActivityQuery } from "@/features/analytics/analyticsApi"
import Skeletons from "@/Skeletons/Skeletons"

const CommitBox = () => {
  const total: number = useSelector(
    (state: RootState) => state.filtersCommit.totalCommit
  )

  const { owner, repo } = useSelector(
    (state: RootState) => state.selectedRepo
  )

  const { isLoading } = useGetStatesActivityQuery({ owner, repo })


  const BestCommits: { value: number, name: string } | undefined = useSelector(
    (state: RootState) => state.filtersCommit.BestCommit
  )
  const lowestCommits: { value: number, name: string } | undefined = useSelector(
    (state: RootState) => state.filtersCommit.lowestCommit
  )
  const AvrageCommitsOfNum: number | undefined = useSelector(
    (state: RootState) => state.filtersCommit.avrageCommit
  )
  const filter = useSelector(
    (state: RootState) => state.filtersCommit.filter
  )

  if (isLoading) return (
    <div className="activityBoxStyle bgMutedCss">
     <Skeletons>
      <Skeleton className="w-full h-10" />
      <Skeleton className="w-full h-100" />
     </Skeletons>
    </div>
  );


  return (
    <>
      <div className="activityBoxStyle bgMutedCss ">
        {/* COMMIT HEADING */}
        <div className='flex items-center justify-between w-full'>
          <h3 className="font-Outfit text-[1rem]">Commite Trend</h3>
          <div className="gap-2 flex">
            <IconBox icon={faFilter} heading="filters" right="years" bottom="month" top="week" />
            <IconBox icon={faPen} heading="edit" />
          </div>
        </div>
        {/*  */}

        <hr className="opacity-(--hr-secondary)" />

        {/* COMMIT TREND INFO */}
        <CommitGraph />
        {/*  */}

        {/* COMMIT INFO HEADLINCE */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))]  gap-3">
          <CommitInfo value={total} heading="Total Commits" icon={faCodeCommit} />
          <CommitInfo value={BestCommits?.value} heading="Best Commits" info={BestCommits?.name} icon={faTrophy} />
          <CommitInfo value={lowestCommits?.value} heading="Lowest Commits" info={lowestCommits?.name} icon={faCalendar} />
          <CommitInfo value={AvrageCommitsOfNum} heading="Avrage Commits" info={`This ${filter}`} icon={faTachometerAverage} />
        </div>
        <hr className=" mt-3 opacity-(--hr-secondary)" />
      </div>
    </>
  )
}

export default CommitBox
