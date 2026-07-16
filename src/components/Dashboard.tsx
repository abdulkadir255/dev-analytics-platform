import { useGetPostsQuery } from "../features/analytics/analyticsApi"

const Dashboard = () => {
    const { data, isLoading, error } = useGetPostsQuery();
    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error</p>;
    return (
        <div>
           {data.key}
        </div>
    )
}

export default Dashboard
