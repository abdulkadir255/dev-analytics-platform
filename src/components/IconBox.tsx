import { Button } from "@/components/ui/button"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/app/store";
import { setFilter } from "@/features/filters/filters";

type Props = {
    icon: IconDefinition;
    top?: string;
    right?: string;
    heading?: string;
    bottom?: string;
};

type positionTyep = "week" | "month" | "year"
const IconBox = ({ icon, top = "Top", bottom = "Bottom", right = "Right", heading = "Panel Position" }: Props) => {
    const [position, setPosition] = useState<positionTyep>("week")
    const dispatch = useDispatch<AppDispatch>()
    useEffect(() => {
        dispatch(setFilter(position))
    }, [position])
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button className="border-(--text-secondary) cursor-pointer  bg-(--dev-bg-dar) "><FontAwesomeIcon className="text-[11px] md:text-[13px] lg:text-[14px]" icon={icon} /></Button>} />
            <DropdownMenuContent className="w-32">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>{heading}</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
                        <DropdownMenuRadioItem value="week">{top}</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="month">{bottom}</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="year">{right}</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default IconBox
