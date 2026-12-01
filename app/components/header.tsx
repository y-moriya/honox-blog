import { useRequestContext } from "hono/jsx-renderer";

type NavItem = {
  href: string;
  label: string;
  isActive: (path: string) => boolean;
};

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Top", isActive: (p) => p === "/" },
  { href: "/fixed/about", label: "About", isActive: (p) => p.startsWith("/fixed/about") },
  { href: "/categories", label: "Categories", isActive: (p) => p.startsWith("/categories") },
  {
    href: "/fixed/werewolf-archives",
    label: "Werewolf Archives",
    isActive: (p) => p.startsWith("/fixed/werewolf-archives"),
  },
  { href: "/fixed/contact", label: "Contact", isActive: (p) => p.startsWith("/fixed/contact") },
  { href: "/rss.xml", label: "RSS", isActive: (p) => p === "/rss.xml" },
] as const;

function renderNavItems(currentPath: string) {
  return NAV_ITEMS.map(({ href, label, isActive }) => {
    const active = isActive(currentPath);
    return (
      <li key={href}>
        <a
          href={href}
          aria-current={active ? "page" : undefined}
          class={active ? "font-bold menu-active" : "font-bold"}
        >
          {label}
        </a>
      </li>
    );
  });
}

export function Header() {
  const c = useRequestContext();
  const currentPath = c.req.path;

  return (
    <header class="navbar bg-base-100 border-b border-gray-300">
      <div class="flex-1">
        <h1 class="mx-4 scroll-m-20 text-2xl font-extrabold tracking-tight lg:text-3xl">
          <a href="/">群青日和</a>
        </h1>
      </div>
      <div class="flex-none">
        <div class="dropdown dropdown-end lg:hidden">
          <button
            type="button"
            tabIndex={0}
            class="btn btn-square btn-ghost"
            aria-label="Navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
          <ul
            tabIndex={0}
            class="menu menu-sm dropdown-content mt-3 z-[50] p-2 shadow-sm bg-base-100 rounded-box w-52 border border-gray-200"
          >
            {renderNavItems(currentPath)}
          </ul>
        </div>
        <ul class="menu menu-horizontal px-1 hidden lg:flex">{renderNavItems(currentPath)}</ul>
      </div>
    </header>
  );
}
