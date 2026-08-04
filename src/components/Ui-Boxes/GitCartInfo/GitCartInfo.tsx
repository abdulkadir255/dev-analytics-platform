
import { useGetRepoQuery } from "@/features/analytics/analyticsApi";
import { Skeleton } from "@/components/ui/skeleton";
import Skeletons from "@/Skeletons/Skeletons";
import GitCartInfoBox from "./GitCartInfoBox";
import { faLanguage, faCircleNodes, faEye } from "@fortawesome/free-solid-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons/faGlobe";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { motion } from "motion/react";
import { useMemo } from "react";
import Alert from "../Alert";
import { enterAnimation } from "@/animations";


interface CartType {
    title: string
    icon: IconDefinition
    value: string | number | null | undefined
    text: string
    key: number
}


const GitCartInfo = () => {
    const { owner, repo } = useSelector(
        (state: RootState) => state.selectedRepo
    );


    const repoQuery = useGetRepoQuery(
        { owner, repo },
        {
            skip: !owner || !repo,
        }
    )

    const cardItems: CartType[] = useMemo(() => {
        return [
            {
                title: "Primary Language",
                icon: faLanguage,
                value: repoQuery.data?.language,
                key: 1,
                text: "Primary language used",
            },
            {
                title: "Network",
                value: repoQuery.data?.network_count,
                icon: faCircleNodes,
                text: "Repository forks",
                key: 2,
            },
            {
                title: "Subscribers",
                value: repoQuery.data?.subscribers_count,
                icon: faGlobe,
                text: "Users subscribed to updates",
                key: 3,
            },
            {
                title: "Watchers",
                value: repoQuery.data?.watchers_count,
                icon: faEye,
                text: "Users watching this repository",
                key: 4,
            },
        ];
    }, [repoQuery.data]);

     if(repoQuery.isError){
        return (
          <Alert error ={repoQuery.error}/>
        )
      }

    return (
        <motion.div variants={enterAnimation} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            {repoQuery.isLoading ? (<Skeletons>
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-20 w-full" />
            </Skeletons>) :
                (
                    cardItems.map((items) => (
                            <motion.div key={items.key} whileHover={{ scale: 1.03 }}>
                                <GitCartInfoBox title={items.title} icon={items.icon} text={items.text} value={items.value} />
                            </motion.div>
                        ))
                )}
        </motion.div>
    )
}

export default GitCartInfo
