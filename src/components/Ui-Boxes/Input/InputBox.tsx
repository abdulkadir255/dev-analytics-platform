import { Input } from "@/components/ui/input"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { useGetSearchItemQuery } from "@/features/analytics/analyticsApi";
import { useEffect, useState } from "react"

const InputBox = () => {
    const [inputValue, setInputValue] = useState<string>("")
    const [text, setText] = useState<string>("");
    const [searchRepo, setSearchRepo] = useState({
        owner:"",
        repo: "",
    })

    const searchBar = useGetSearchItemQuery({ query: inputValue })


    function inputUpdate(e) {
        setText(e.target.value);
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setInputValue(text);
        }, 100);

        return () => clearTimeout(timer);
    }, [text]);



    const handleRepoClick = (repo) => {
       setSearchRepo({
        owner: repo.owner.logo,
        repo: repo.name,
       });
       setText(repo.full_name)
    };

    return (
        <div className="relative">
            <Input value={text} onChange={inputUpdate} placeholder='Enter Values' className='mt-5 bg-[#ffffff0d] text-sm md:text-base lg:text-lg rounded-sm p-5 font-Outfit border-(--border-ligth) border-1 input' />

            <div className={`absolute ${inputValue.length === 0 ? "hidden" : ""}`}>
                <ScrollArea className="top-full left-0 mt-2 h-[200px] w-full rounded-md border p-4 shadow-lg z-50 bg-[var(--text-primery)] text-[var(--dev-bg-dar)] cursor-pointer">
                    {searchBar.data?.items?.map((repo) => (
                        <div onClick={() => handleRepoClick(repo)} key={repo.id}>
                            <p>{repo.full_name}</p>
                        </div>
                    ))}
                </ScrollArea>
            </div>
        </div>
    )

}
export default InputBox
