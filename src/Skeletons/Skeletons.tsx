import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

const Skeletons = ({ children }: CardProps) => {
    return (
        <div className="space-y-4">
            {children}
        </div>
    )
}

export default Skeletons
