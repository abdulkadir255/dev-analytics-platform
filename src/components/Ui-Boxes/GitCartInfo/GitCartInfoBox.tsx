import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";


interface PropType {
    title: string
    icon : IconDefinition
    value: string | number | null | undefined
    text: string
}
const GitCartInfoBox = ({ title, icon, value, text, }: PropType) => {
    const formattedValue =
    typeof value === "number"
      ? new Intl.NumberFormat("en", {
          notation: "compact",
        }).format(value)
      : value;

return (
    <div>
        <div className="py-5 px-5 flex flex-col gap-4 rounded-lg border-(--border-ligth) border-1 bg-gradient-to-r from-[var(--bg-from)] via-[var(--bg-via)] to-[var(--bg-to)]">
            {/* Title */}
            <div className="flex items-center text-sm md:text-base gap-2">
                <FontAwesomeIcon className="text-[.8em]" icon={icon} />
                <p className="text-[var(--text-secondary)] font-RobotoMono">{title}</p>
            </div>

            {/* basic Info */}
            <h2 className="text-[var(--dev-primary)] font-RobotoMono text-3xl">{formattedValue}</h2>

            {/* text */}

            <p className="font-JetBrains text-[var(--text-muted)] text-xs" >{text}</p>
        </div>

    </div>
)
}

export default GitCartInfoBox
