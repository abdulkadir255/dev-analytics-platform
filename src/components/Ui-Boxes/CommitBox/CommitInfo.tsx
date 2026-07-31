
import { type IconDefinition} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { memo } from "react"

type propType = {
  value: number | undefined,
  heading: string,
  icon: IconDefinition,
  info?:string | undefined
}

const CommitInfo = ({value,heading,icon,info}:propType) => {

  return (
    <div className="p-2 w-full flex flex-col border relative  border-(--border-ligth)  rounded-lg text-(--text-pramery)">
      <p className="font-Google font-extralight text-[.7rem] lg:text-[1rem] text-(--text-muted)">{heading}</p>
      <h1 className="font-Roboto-Mono text-[1rem] lg:text-[1.5rem] text-(--text-primery) font-medium">{value} ---</h1>
      {info? (<p className="font-Google font-extralight text-[.7rem] lg:text-[1rem] text-(--text-muted)">{info}</p>):("")}
      <FontAwesomeIcon className="absolute right-2 top-3 text-[.8rem] lg:text-sm " icon={icon}/>

    </div>
  )
}

export default memo(CommitInfo)
