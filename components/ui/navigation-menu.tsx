"use client";

import * as React from "react";
import { NavigationMenu as BaseNav } from "@base-ui/react/navigation-menu";
import { IconChevronDown } from "@tabler/icons-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface NavigationMenuProps extends Omit<React.ComponentPropsWithoutRef<typeof BaseNav.Root>, "value" | "defaultValue" | "onValueChange" | "delay"> {
  size?: "default" | "compact";
  delayDuration?: number;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

const NavigationMenuSizeContext = React.createContext<"default" | "compact">("default");
const useNavSize = () => React.useContext(NavigationMenuSizeContext);

export const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(function NavigationMenu({ size = "default", delayDuration = 120, value, defaultValue, onValueChange, className, children, ...props }, ref) {
  return <NavigationMenuSizeContext.Provider value={size}><BaseNav.Root ref={ref as React.Ref<HTMLElement>} delay={delayDuration} value={value as never} defaultValue={defaultValue as never} onValueChange={(next) => onValueChange?.((next ?? null) as string | null)} className={cn("relative", className)} {...props}>{children}<BaseNav.Portal><BaseNav.Positioner collisionPadding={12} sideOffset={10} className="z-130 outline-none"><BaseNav.Popup className="origin-[var(--transform-origin)] rounded-[14px] border border-[#e8e5e3] bg-white text-[#252326] shadow-[0_20px_44px_rgba(31,25,27,.14)] transition-[opacity,scale] duration-180 data-[starting-style]:scale-[.96] data-[starting-style]:opacity-0"><BaseNav.Viewport className="relative overflow-hidden transition-[width,height] duration-220" /></BaseNav.Popup></BaseNav.Positioner></BaseNav.Portal></BaseNav.Root></NavigationMenuSizeContext.Provider>;
});

export const NavigationMenuList = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<typeof BaseNav.List>>(function NavigationMenuList({ className, ...props }, ref) {
  return <BaseNav.List ref={ref} className={cn("flex list-none items-center gap-1", className)} {...props} />;
});

export const NavigationMenuItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<typeof BaseNav.Item>>(function NavigationMenuItem({ className, ...props }, ref) {
  return <BaseNav.Item ref={ref} className={cn("relative", className)} {...props} />;
});

export const NavigationMenuTrigger = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof BaseNav.Trigger> & { showChevron?: boolean }>(function NavigationMenuTrigger({ className, showChevron = true, children, ...props }, ref) {
  const size = useNavSize();
  return <BaseNav.Trigger ref={ref} className={cn("group/oneerp-nav inline-flex select-none items-center gap-2 rounded-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#ef202c]", size === "compact" ? "px-3 py-2 text-[13px]" : "px-5 py-4 text-[20px]", className)} {...props}>{children}{showChevron && <IconChevronDown size={18} stroke={2.2} className="transition-transform duration-200 group-data-[popup-open]/oneerp-nav:rotate-180" />}</BaseNav.Trigger>;
});

export const NavigationMenuContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof BaseNav.Content> & { width?: string }>(function NavigationMenuContent({ className, width, ...props }, ref) {
  return <BaseNav.Content ref={ref} className={cn("outline-none", width, className)} {...props} />;
});

export const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, React.ComponentPropsWithoutRef<typeof BaseNav.Link>>(function NavigationMenuLink({ className, ...props }, ref) {
  return <BaseNav.Link ref={ref} className={cn("inline-flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#ef202c]", className)} {...props} />;
});
