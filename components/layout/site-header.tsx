"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly exact?: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "Acasă", exact: true },
  { href: "/numerologie", label: "Numerologie" },
  { href: "/bioritm", label: "Bioritm" },
  { href: "/ghiduri", label: "Ghiduri" },
  { href: "/despre", label: "Despre" },
  { href: "/contact", label: "Contact" },
];

function isCurrentNavItem(pathname: string, item: NavItem): boolean {
  if (item.exact) {
    return pathname === item.href;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function supportsNativePopover(): boolean {
  return typeof HTMLElement !== "undefined" && Object.hasOwn(HTMLElement.prototype, "popover");
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const inner = navRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) {
      return;
    }

    const nativePopover = supportsNativePopover();
    let frameId = 0;
    let lastCollapsedWidth = 0;

    const isMenuOpen = (): boolean =>
      nativePopover
        ? menu.matches(":popover-open")
        : menu.classList.contains(":popover-open");

    const measure = (): void => {
      const wasOpen = isMenuOpen();

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;

      if (fits) {
        menu.classList.remove(":popover-open");
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastCollapsedWidth = header.clientWidth;

        if (wasOpen) {
          if (nativePopover) {
            if (menu.isConnected) {
              menu.showPopover();
            }
          } else {
            menu.classList.add(":popover-open");
          }
        }
      }

      if (frameId !== 0) {
        cancelAnimationFrame(frameId);
      }
      frameId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
        frameId = 0;
      });
    };

    measure();

    const observer = new ResizeObserver((entries) => {
      const isWide = header.classList.contains("is-wide");

      if (!isWide) {
        if (header.clientWidth > lastCollapsedWidth) {
          measure();
        }
        return;
      }

      const relevantChange = entries.some(
        (entry) => entry.target === header || entry.target === menu,
      );
      if (relevantChange) {
        measure();
      }
    });

    observer.observe(header);
    observer.observe(menu);

    return () => {
      observer.disconnect();
      if (frameId !== 0) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    if (supportsNativePopover()) {
      return;
    }

    const button = buttonRef.current;
    const menu = menuRef.current;
    if (!button || !menu) {
      return;
    }

    const handleButtonClick = (): void => {
      if (!menu.hasAttribute("popover")) {
        return;
      }
      menu.classList.toggle(":popover-open");
    };

    const handleDocumentClick = (event: MouseEvent): void => {
      if (!menu.classList.contains(":popover-open")) {
        return;
      }
      const target = event.target;
      if (target instanceof Node && !menu.contains(target) && !button.contains(target)) {
        menu.classList.remove(":popover-open");
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape" && menu.classList.contains(":popover-open")) {
        menu.classList.remove(":popover-open");
        button.focus();
      }
    };

    button.addEventListener("click", handleButtonClick);
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      button.removeEventListener("click", handleButtonClick);
      document.removeEventListener("click", handleDocumentClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !menu.hasAttribute("popover")) {
      return;
    }

    if (supportsNativePopover()) {
      if (menu.matches(":popover-open")) {
        menu.hidePopover();
      }
    } else {
      menu.classList.remove(":popover-open");
    }
  }, [pathname]);

  return (
    <header ref={headerRef} className="site-header">
      <nav ref={navRef} className="site-nav" aria-label="Navigare principală">
        <Link href="/" prefetch={false} className="site-logo">
          SpiritHub.ro
        </Link>

        <button
          ref={buttonRef}
          className="menu-button"
          type="button"
          popoverTarget="site-menu"
          popoverTargetAction="toggle"
          aria-controls="site-menu"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span>Meniu</span>
        </button>

        <ul ref={menuRef} id="site-menu" className="site-menu" popover="auto">
          {NAV_ITEMS.map((item) => {
            const isCurrent = isCurrentNavItem(pathname, item);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="site-menu-link"
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
