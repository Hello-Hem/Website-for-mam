"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Publications", href: "/publications" },
    { name: "Projects", href: "/projects" },
    { name: "Events", href: "/events" },
    { name: "Students", href: "/students" },
    { name: "CV", href: "/cv" },
    { name: "Hobbies", href: "/hobbies" }
  ];

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">Prof. Rimjhim</div>

        <nav>
          <ul className="nav-links">
            {navItems.map(item => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li
                  key={item.href}
                  className={isActive ? "active" : ""}
                >
                  <Link href={item.href}>{item.name}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
