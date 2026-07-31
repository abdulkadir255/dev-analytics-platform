import IconBox from "@/components/IconBox"
import { faCalendar, faCodeCommit, faFilter, faPen, faTachometerAverage, faTrophy } from "@fortawesome/free-solid-svg-icons"
import CommitGraph from "./CommitGraph"
import CommitInfo from "./CommitInfo"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"
import { Skeleton } from "@/components/ui/skeleton"
import { useGetStatesActivityQuery } from "@/features/analytics/analyticsApi"
import Skeletons from "@/Skeletons/Skeletons"
import Alert from "../Alert"
import { enterAnimation } from "@/animations";
import { motion } from "motion/react"

const CommitBox = () => {

  const { owner, repo } = useSelector(
    (state: RootState) => state.selectedRepo
  )

  const {
    isLoading,
    isError,
    error,
  } = useGetStatesActivityQuery(
    { owner, repo },
    {
      skip: !owner || !repo,
    }
  );
  const {
    totalCommit,
    BestCommit,
    lowestCommit,
    avrageCommit,
    filter,
  } = useSelector(
    (state: RootState) => state.filtersCommit
  );

  if (isLoading) return (
    <div className="activityBoxStyle bgMutedCss">
      <Skeletons>
        <Skeleton className="w-full h-10" />
        <Skeleton className="w-full h-100" />
      </Skeletons>
    </div>
  );


  if (isError) {
    return (
      <Alert error={error} />
    )
  }


  return (
    <>
      <motion.div variants={enterAnimation} initial="hidden" whileInView="visible" viewport={{ once: true }} className="activityBoxStyle bgMutedCss ">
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
          <CommitInfo value={totalCommit} heading="Total Commits" icon={faCodeCommit} />
          <CommitInfo value={BestCommit?.value} heading="Best Commits" info={BestCommit?.name} icon={faTrophy} />
          <CommitInfo value={lowestCommit?.value} heading="Lowest Commits" info={lowestCommit?.name} icon={faCalendar} />
          <CommitInfo value={avrageCommit} heading="Avrage Commits" info={`This ${filter}`} icon={faTachometerAverage} />
        </div>
        <hr className=" mt-3 opacity-(--hr-secondary)" />
      </motion.div>
    </>
  )
}

export default CommitBox
