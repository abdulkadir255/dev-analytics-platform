import type { RootState } from "@/app/store"
import { useGetRepoQuery } from "@/features/analytics/analyticsApi"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFacebook, faGitAlt, faGithubAlt, faInstagram, faProductHunt, faTeamspeak, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { useSelector } from "react-redux"
import { faHome, faLink, faShield, faTree, type IconDefinition } from "@fortawesome/free-solid-svg-icons"
import { Fragment } from "react/jsx-runtime"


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

    const footerObj: dataType[] = [
        {
            title: "Home",
            icon: faHome,
            url: "/"
        },
        {
            title: "Support",
            icon: faTree,

        },
        {
            title: "Seurity",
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
            title: "User GitHub Page",
            icon: faGitAlt,
            url: data?.homepage
        },
        {
            title: " User Home Page",
            icon: faHome,
            url: data?.owner?.html_url
        },
        {
            title: "License",
            icon: faLink,
            license: data?.license?.name
        },
    ]

    if (isLoading) return;


    return (
        <>
            <div className="bg-(--dev-footer-dark) z-1 mt-10 py-20 relative">
                <div className="grid grid-cols-[1fr_2fr] z-3 gap-6 relative  items-center">
                    <div className=" p-3 flex flex-col items-center justify-center gap-3">
                        <FontAwesomeIcon icon={faGithubAlt} className="text-[9vw]" />
                        <p className="text-[.5rem] md:text-[.6rem] font-Kameron text-(--text-secondary) lg:text-[.8rem] text-center">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                        <div>
                            <FontAwesomeIcon className="iconStyle" icon={faInstagram} />
                            <FontAwesomeIcon className="iconStyle" icon={faFacebook} />
                            <FontAwesomeIcon className="iconStyle" icon={faTwitter} />
                        </div>
                    </div>
                    <ul className="underline decoration-solid decoration-(--text-primery) items-center grid font-Outfit grid-cols-2 text-[.6rem] md:text-[1rem] text-(--text-primery)  gap-2">
                        {footerObj.map((items, index) => {
                            console.log(items?.url);

                            return <Fragment key={index}>
                                <li className="cursor-pointer"><a href={items.url}><FontAwesomeIcon className="text-[.8em] text-(--text-primery) mx-1" icon={items.icon} />{items.title}</a> {items.license ? `:-- ${items.license}` : ""}</li>
                            </Fragment>
                        })}
                    </ul>
                </div>
                <h1 className="z-2 waterMark absolute text-[13vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 tracking-[5vw]  text-transparent [-webkit-text-stroke:2px_var(--border-ligth)]">GITHUB</h1>

                <hr className=" -bottom-10 relative opacity-(--hr-secondary) " />
            </div>

        </>

    )
}

export default Footer
