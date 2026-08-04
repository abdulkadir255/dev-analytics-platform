import { Button } from "@/components/ui/button";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useEffect, useState } from "react";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";



const DarkMode = () => {

    const [isDark, setIsDark] = useState(false);
    const [modeIcon, setModeIcon] = useState<IconDefinition>(faSun)

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    const activeMode = () => {
        setIsDark(prev => !prev);
        setModeIcon(isDark? faMoon : faSun)
    };


    return (
        <Button onClick={activeMode} className="border-0 text-xs md:text-sm w-7 h-7 md:w-8 md:h-8 text-center cursor-pointer bg-(--text-primery) text-(--dev-bg-dar) rounded-[50%]"><FontAwesomeIcon icon={modeIcon} /></Button>
    )
}

export default DarkMode
