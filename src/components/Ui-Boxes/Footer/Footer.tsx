import type { RootState } from "@/app/store"
import { useGetRepoQuery } from "@/features/analytics/analyticsApi"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFacebook, faGitAlt, faGithubAlt, faInstagram, faProductHunt, faTeamspeak, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { useSelector } from "react-redux"
import { faHome, faLink, faShield, faTree, type IconDefinition } from "@fortawesome/free-solid-svg-icons"
import { useMemo } from "react"
import { Fragment } from "react"
import { motion } from "motion/react"


interface dataType {
    title: string
    icon: IconDefinition
    url?: string
    license?: string
}
const Footer = () => {
    const { owner, repo } = useSelector(
        (state: RootState) => state.selectedRepo
    )
    const { data, isLoading } = useGetRepoQuery({ owner, repo });

    const footerItems = useMemo<dataType[]>(
        () => [
            {
                title: "Home",
                icon: faHome,
                url: "/",
            },
            {
                title: "Support",
                icon: faTree,
            },
            {
                title: "Security",
                icon: faShield,
            },
            {
                title: "Team",
                icon: faTeamspeak,
            },
            {
                title: "Product",
                icon: faProductHunt,
            },
            {
                title: "Repository Homepage",
                icon: faGitAlt,
                url: data?.homepage,
            },
            {
                title: "GitHub Profile",
                icon: faHome,
                url: data?.owner?.html_url,
            },
            {
                title: "License",
                icon: faLink,
                license: data?.license?.name,
            },
        ],
        [data]
    );

    if (isLoading) return;


    return (
            <motion.div initial={{opacity:0,y:150}} whileInView={{opacity:1,y:0}} transition={{duration:1,ease:[0, 0.71, 0.2, 1.01]}} className="bg-(--dev-footer-dark) z-1 mt-10 py-20 relative">
                <div className="grid grid-cols-[1fr_2fr] z-3 gap-6 relative  items-center">
                    <div className="p-3 flex flex-col items-center justify-center gap-3">
                        <FontAwesomeIcon icon={faGithubAlt} className="text-[9vw] text-(--footer-text-primery)" />
                        <p className="text-[.5rem] md:text-[.6rem] font-Kameron text-(--text-secondary) lg:text-[.8rem] text-center">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                        <div className = "text-(--footer-text-primery)">
                            <FontAwesomeIcon className="iconStyle" icon={faInstagram} />
                            <FontAwesomeIcon className="iconStyle" icon={faFacebook} />
                            <FontAwesomeIcon className="iconStyle" icon={faTwitter} />
                        </div>
                    </div>
                    <ul className="underline decoration-solid decoration-(--footer-text-primery) items-center grid font-Outfit grid-cols-2 text-[.6rem] md:text-[1rem] text-(--footer-text-primery)  gap-2">
                        {footerItems.map((items, index) => {
                            return <Fragment key={index}>
                                <li className="cursor-pointer"><a href={items.url}><FontAwesomeIcon className="text-[.8em] mx-1" icon={items.icon} />{items.title}</a> {items.license ? `:-- ${items.license}` : ""}</li>
                            </Fragment>
                        })}
                    </ul>
                </div>
                <h1 className="z-2 waterMark absolute text-[13vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 tracking-[5vw]  text-transparent [-webkit-text-stroke:2px_var(--border-ligth)]">GITHUB</h1>

                <hr className=" -bottom-10 relative opacity-(--hr-secondary) " />
            </motion.div>
    )
}

export default Footer
