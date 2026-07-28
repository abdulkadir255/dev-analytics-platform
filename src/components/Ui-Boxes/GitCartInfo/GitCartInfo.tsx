
import { useGetRepoQuery } from "@/features/analytics/analyticsApi";
import { Skeleton } from "@/components/ui/skeleton";
import Skeletons from "@/Skeletons/Skeletons";
import GitCartInfoBox from "./GitCartInfoBox";
import { faLanguage, faCircleNodes, faEye } from "@fortawesome/free-solid-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons/faGlobe";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";


interface CartType {
    title: string
    icon: IconDefinition
    value: string | number | null | undefined
    text: string
    key: number
}


const GitCartInfo = () => {
    const { owner, repo } = useSelector(
        (state:RootState) => state.selectedRepo
    );


    const repoQuery = useGetRepoQuery({ owner: owner, repo: repo })

    const CartObj: CartType[] = [
        {
            title: "Language",
            icon: faLanguage,
            value: repoQuery?.data?.language,
            key: 1,
            text: "Programing language detected",
        },
        {
            title: "Network",
            value: repoQuery?.data?.network_count,
            icon: faCircleNodes,
            text: "User Network Counter",
            key: 2,
        },
        {
            title: "Subscribers",
            value: repoQuery?.data?.subscribers_count,
            icon: faGlobe,
            text: "User Subscribers detected",
            key: 3,
        },
        {
            title: "Watchers",
            value: repoQuery?.data?.watchers_count,
            icon: faEye,
            text: "User watchers detected",
            key: 4,
        }
    ];

    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            {repoQuery.isLoading ? (<Skeletons>
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-20 w-full" />
            </Skeletons>) :
                (
                    CartObj.map((items) => {
                        return <GitCartInfoBox key={items.key} title={items.title} icon={items.icon} text={items.text} value={items.value} />
                    })
                )}
        </div>
    )
}

export default GitCartInfo
