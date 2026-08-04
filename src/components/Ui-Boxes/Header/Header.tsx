
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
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
import DarkMode from "@/components/DarkMode";
const Header = () => {
  return (
    <div className="w-full py-3 px-0 md:p-3 flex justify-between items-center border-b border-(--border-ligth)">
      <div className="text-[clamp(1.2rem,2vw,1.6rem)] gap-3 flex items-center">
        <FontAwesomeIcon className="text-[1em] bg-(--dev-primary) text-white p-1 rounded-sm" icon={faGithub} />
        <h5 className="font-Outfit">Dev Analytics</h5>
      </div>
      <div className="flex gap-0 md:gap-2 items-center">
        <div className="md:block hidden">
          <ul className="items-center flex cursor-pointer font-Outfit text-base gap-3">
            <li>Profile</li>
            <li>Billing</li>
            <li>Settings</li>
            <li className="text-red-400 ">Log out</li>
          </ul>
        </div>
        <DarkMode />
        <div className="md:hidden ">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button className="bg-transparent text-[clamp(1.2rem,2vw,1.6rem)]"><FontAwesomeIcon className="text-(--text-primery) " icon={faBars} /></Button>} />
            <DropdownMenuContent className="w-25 md:w-35 lg:w-40">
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
              <DropdownMenuItem className="text-red-500">
                Log out
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}

export default Header
