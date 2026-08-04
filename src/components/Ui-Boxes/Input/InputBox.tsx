import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

import { useGetSearchItemQuery } from "@/features/analytics/analyticsApi";
import { setSelectedRepo } from "@/features/selectedRepoSlice/selectedRepoSlice";

interface RepoType {
    owner: {
        login: string
    }
    name: string
    full_name: string
    id?: number
}

const InputBox = () => {
    const dispatch = useDispatch();

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const wrapperRef = useRef<HTMLDivElement>(null);

    // Debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim());
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    const { data, isLoading, isError, error } = useGetSearchItemQuery(
        {
            query: debouncedSearch,
        },
        {
            skip: debouncedSearch.length === 0,
        }
    );

    // Close dropdown on outside click
    useEffect(() => {
        const handleOutside = (e: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutside);

        return () => {
            document.removeEventListener("mousedown", handleOutside);
        };
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        setIsOpen(true);
    };

    const handleRepoClick = (repo: RepoType) => {
        dispatch(
            setSelectedRepo({
                owner: repo.owner.login,
                repo: repo.name,
            })
        );

        // Show selected repo
        setSearch(repo.full_name);

        // Stop search request
        setDebouncedSearch("");

        // Close dropdown
        setIsOpen(false);
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <p className="p-3 text-sm font-Outfit w-50">
                    Searching...
                </p>
            );
        }

        if (isError) {
            let message: string|undefined = "Something went wrong";

            if ("status" in error) {
                if (
                    error.data &&
                    typeof error.data === "object" &&
                    "message" in error.data
                ) {
                    message = String(error.data.message);
                }
            } else {
                message = error.message;
            }

            return (
                <p className="p-3 text-red-500 text-sm w-50">
                    {message}
                </p>
            );
        }

        if (!data || data.items.length === 0) {
            return (
                <p className="p-3 text-sm w-50">
                    No repositories found.
                </p>
            );
        }

        return data.items.map((repo) => (
            <button
                key={repo.id}
                onClick={() => handleRepoClick(repo)}
                className="w-full text-sm md:text-base text-left px-3 py-2 hover:bg-gray-100 transition"
            >
                {repo.full_name}
            </button>
        ));
    };

    return (
        <div className="relative" ref={wrapperRef}>
            <Input
                value={search}
                onChange={handleChange}
                placeholder="Search GitHub Repository..."
                className="mt-5 bg-[#9e919134] p-5"
            />

            <div className="absolute">
                {isOpen && debouncedSearch && (
                    <ScrollArea className="z-50 mt-2 h-60 w-auto rounded-md border bg-white text-black shadow-lg">
                        {renderContent()}
                    </ScrollArea>
                )}
            </div>
        </div>
    );
};

export default InputBox;