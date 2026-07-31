import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useGetSearchItemQuery } from "@/features/analytics/analyticsApi";
import { setSelectedRepo } from "@/features/selectedRepoSlice/selectedRepoSlice";
// import { faLessThanEqual } from "@fortawesome/free-solid-svg-icons/faLessThanEqual";
import { useEffect, useRef, useState } from "react"
import { useDispatch } from "react-redux";


interface RepoType {
    owner: {
        login: string
    }
    name: string
    full_name: string
    id?: number
}
const InputBox = () => {
    const [inputValue, setInputValue] = useState<string>("")
    const [active, setActive] = useState<boolean>()
    const [text, setText] = useState<string>("");
    const dispatch = useDispatch()
    const { data, isLoading, isError, error } = useGetSearchItemQuery({ query: inputValue }, {
        skip: inputValue.trim() === "",
    })

    const wrapperRef = useRef<HTMLDivElement>(null);
    function inputUpdate(e: React.ChangeEvent<HTMLInputElement>) {
        setText(e.target.value);
        setActive(true)
    }

    useEffect(() => {
        setInputValue(text);
    }, [text]);



    const handleRepoClick = (repo: RepoType) => {
        dispatch(
            setSelectedRepo({
                owner: repo.owner.login,
                repo: repo.name,
            })
        );
        setText(repo.full_name)
        setActive(false)
    };

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target as Node)
            ) {
                setActive(false);
            }
        };

        document.addEventListener("click", handleClickOutside);

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);


    const renderRepoData = () => {

        if (isError) {
            let message = "Something went wrong.";

            if ("status" in error) {
                if (typeof error.data === "string") {
                    message = error.data;
                } else if (
                    error.data &&
                    typeof error.data === "object" &&
                    "message" in error.data
                ) {
                    message = String(error.data.message);
                }
            } else if (error.message) {
                message = error.message;
            }

            return <p className="font-Google text-red-500">{message}</p>
        }


        if (data?.items.length === 0) {
            return (
                <p className="font-Google text-center">
                    No repositories found.
                </p>
            );
        }

        if (data) {
            return (
                data.items.map((repo) => (
                    <div onClick={() => handleRepoClick(repo)} key={repo.id} className="">
                        <p className="font-Outfit font-normal text-sm my-2 underline px-2">{repo.full_name}</p>
                    </div>
                ))
            )
        }
        return null;
    }

    return (
        <div className="relative" ref={wrapperRef}>
            <Input value={text} onChange={inputUpdate} placeholder='Enter Values' className='mt-5 bg-[#9e919134] text-sm md:text-base lg:text-lg rounded-sm p-5 font-Outfit border-(--border-ligth) border input' />
            <div className={`absolute ${active === false || inputValue.length === 0 ? "hidden" : ""}`}>
                {/* Scroll Areaa */}
                {!isLoading && (
                    <ScrollArea className="top-full left-0 mt-2 h-50 w-60 rounded-md bg-white text-black py-2 z-50 cursor-pointer">
                        {renderRepoData()}
                    </ScrollArea>
                )}
                {/*  */}
            </div>
        </div>
    )

}
export default InputBox
