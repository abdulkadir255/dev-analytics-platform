
import { useGetRepoQuery } from "@/features/analytics/analyticsApi";
import { Skeleton } from "@/components/ui/skeleton";
import Skeletons from "@/Skeletons/Skeletons";
import GitCartInfoBox from "./GitCartInfoBox";
import { faLanguage,faCircleNodes,faEye  } from "@fortawesome/free-solid-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons/faGlobe";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";


interface CartType {
    title: string
    icon: IconDefinition
    value: string | number | null | undefined
    text: string
}


const GitCartInfo = () => {
    const repo = useGetRepoQuery({ owner: "facebook", repo: "react" })
    const CartObj: CartType[] = [
        {
            title: "Language",
            icon: faLanguage,
            value: repo?.data?.language,
            text: "Programing language detected",
        },
        {
            title: "Network",
            value: repo?.data?.network_count,
            icon: faCircleNodes,
            text: "User Network Counter",
        },
        {
            title: "Subscribers",
            value: repo?.data?.subscribers_count,
            icon: faGlobe,
            text: "User Subscribers detected",
        },
        {
            title: "Watchers",
            value: repo?.data?.watchers_count,
            icon: faEye,
            text: "User watchers detected",
        }
    ];

    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] mt-5 gap-4">
            {repo.isLoading ? (<Skeletons>
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-20 w-full" />
            </Skeletons>) :
                (
                    CartObj.map((items) => {
                        return <GitCartInfoBox title={items.title} icon = {items.icon} text={items.text} value={items.value} />
                    })
                )}
        </div>
    )
}

export default GitCartInfo
