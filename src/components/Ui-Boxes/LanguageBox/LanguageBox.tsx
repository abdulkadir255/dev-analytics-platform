
import { faGear, faClipboard} from "@fortawesome/free-solid-svg-icons";
import { useGetLanguageQuery } from "@/features/analytics/analyticsApi";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import IconBox from "@/components/IconBox";
import { Fragment } from "react/jsx-runtime";
import { Skeleton } from "@/components/ui/skeleton"
import Skeletons from "@/Skeletons/Skeletons";
import Alert from "../Alert";
import { motion } from "motion/react";
import { enterAnimation } from "@/animations";




const LanguageBox = () => {

  const { owner, repo } = useSelector(
    (state: RootState) => state.selectedRepo
  )
  const { data, isLoading, isError, error } = useGetLanguageQuery({
    owner,
    repo,
  });

  if (isLoading) {
    return (
      <div className="activityBoxStyle bgMutedCss">
        <Skeletons>
          <Skeleton className="w-full h-10" />
          <Skeleton className="w-full h-100" />
        </Skeletons>
      </div>
    );
  }


  if (isError) {
    return (
     <Alert error= {error}/>
    )
  }

  if (!data) return null;

  const total = Object.values(data).reduce(
    (sum, value) => sum + value,
    0
  );

  return (
    <motion.div variants={enterAnimation} initial="hidden" whileInView="visible" viewport={{ once: true }} className='activityBoxStyle bgMutedCss'>
      {/*Language  Heading */}
      <div className='flex items-center justify-between w-full'>
        <h3 className="font-Outfit text-[1rem]">Language Distribution</h3>
        <div className="gap-2 flex">
          <IconBox icon={faGear} />
          <IconBox icon={faClipboard} />
        </div>
      </div>
      {/*  */}

      <hr className="opacity-(--hr-secondary)" />

      {/* Language info */}
      <div className="flex flex-col">
        <div className="items-center justify-center gap-4  grid grid-cols-[.3fr_.8fr_4fr_.5fr]">
          {Object.entries(data).map(([language, bytes]) => {
            return <Fragment key={bytes}>
              <div className="bg-(--dev-primary) rounded-[50%] w-2 h-2 m-auto"></div>
              <h5 className="font-JetBrains-Mono text-sm ">{language}</h5>
              <div className={`p-1 bg-(--text-secondary) rounded-lg`} style={{
                width: `${((bytes / total) * 100).toFixed(1)}%`,
              }}></div>
              <p className="font-Kameron text-sm">{((bytes / total) * 100).toFixed(1)}%</p>
            </Fragment>
          })}
        </div>
      </div>
      {/*  */}

      <hr className="opacity-(--hr-secondary)" />
    </motion.div>
  )
}

export default LanguageBox
