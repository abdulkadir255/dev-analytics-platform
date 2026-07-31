import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { animate } from "motion";
import { memo, useEffect, useState } from "react";


interface PropType {
    title: string
    icon: IconDefinition
    value: string | number | null | undefined
    text: string
}
const GitCartInfoBox = ({ title, icon, value, text, }: PropType) => {

    const [displayValue, setDisplayValue] = useState(0);

    // animation //

    useEffect(() => {
        if (typeof value !== "number") return;

        let lastValue = 0;
        const controls = animate(0, value, {
            duration: 3,
            onUpdate(v) {
                setDisplayValue(Math.round(v)); const rounded = Math.round(v);
                if (rounded !== lastValue) {
                    lastValue = rounded;
                    setDisplayValue(rounded);
                }

            },
        });

        return () => controls.stop();
    }, [value]);

    //  ///

    // //final update Value /////

    const formattedValue =
        typeof value === "number"
            ? new Intl.NumberFormat("en", {
                notation: "compact",
            }).format(displayValue)
            : value ?? "N/A";
    // //////
    return (
        <div>
            <div className="py-5 px-5 flex flex-col gap-4 rounded-lg border-(--border-ligth) border bgMutedCss">
                {/* Title */}
                <div className="flex items-center text-sm md:text-base gap-2">
                    <FontAwesomeIcon className="text-[.8em]" icon={icon} />
                    <p className="text-(--text-secondary) font-Google">{title}</p>
                </div>

                {/* basic Info */}
                <h2 aria-live="polite" className="text-(--dev-primary) font-Google text-3xl">
                    {formattedValue}
                </h2>

                {/* text */}

                <p className="font-JetBrains text-(--text-muted) text-xs" >{text}</p>
            </div>

        </div>
    )
}

export default memo(GitCartInfoBox)
