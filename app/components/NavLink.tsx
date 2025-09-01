// NavLink.tsx
import { NavLink as RemixNavLink } from "@remix-run/react";
import clsx from 'clsx';
import type { ReactNode } from "react";

interface NavLinkProps {
  to: string;
  children: ReactNode;
}

const NavLink = ({ to, children }: NavLinkProps) => {
  return (
    <RemixNavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "px-4 py-2 rounded-md font-medium transition-colors",
          isActive
            ? "bg-indigo-500 text-white"
            : "text-gray-700 hover:bg-gray-200"
        )
      }
    >
      {children}
    </RemixNavLink>
  );
};

export default NavLink;