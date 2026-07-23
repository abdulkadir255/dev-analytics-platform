
import "./Header.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub} from "@fortawesome/free-brands-svg-icons";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
const Header = () => {
  return (
    <div className="w-full p-4 flex justify-between items-center border-b-1 border-(--border-ligth)">
      <div className="text-[clamp(1.2rem,2vw,1.6rem)] gap-3 text-[var(--text-primery)] flex items-center">
        <FontAwesomeIcon className="text-[1em] bg-[var(--dev-primary)] p-1 rounded-sm" icon={faGithub} />
        <h5 className="font-Outfit">Dev Analytics</h5>
      </div>
         <DropdownMenu>
      <DropdownMenuTrigger render={<Button className=" text-[clamp(1.2rem,2vw,1.6rem)]"><FontAwesomeIcon className="text-[var(--text-primery)] " icon={faBars} /></Button>} />
      <DropdownMenuContent className="w-[100px] md:w-[140px] lg:w-[160px]">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    </div>
  )
}

export default Header
