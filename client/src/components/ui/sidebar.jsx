import React, { useState, useEffect, useCallback, useMemo, createContext, useContext, forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { PanelLeft } from "lucide-react";
import { Button } from "../components//ui/button";
import { Input } from "../components//ui/input";
import { Separator } from "../components//ui/separator";
import { Sheet, SheetContent } from "../components//ui/sheet";
import { Skeleton } from "../components//ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components//ui/tooltip";
import { cn } from "../../lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

// Sidebar Context
const SidebarContext = createContext(null);

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}

// Sidebar Provider
export const SidebarProvider = forwardRef(({ children, defaultOpen = true, open: openProp, onOpenChange, className, ...props }, ref) => {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = useState(false);
  const [_open, _setOpen] = useState(defaultOpen);
  const open = openProp !== undefined ? openProp : _open;

  const setOpen = useCallback((value) => {
    const openState = typeof value === "function" ? value(open) : value;
    _setOpen(openState);
    onOpenChange?.(openState);
    document.cookie = `sidebar=${openState}; path=/; max-age=${60 * 60 * 24 * 7}`;
  }, [open, onOpenChange]);

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile(prev => !prev);
    } else {
      setOpen(prev => !prev);
    }
  }, [isMobile, setOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "b") {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  const state = open ? "expanded" : "collapsed";

  const contextValue = useMemo(() => ({
    state,
    open,
    setOpen,
    isMobile,
    openMobile,
    setOpenMobile,
    toggleSidebar,
  }), [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]);

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div ref={ref} className={cn("group/sidebar-wrapper flex min-h-screen w-full", className)} {...props}>
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
});

// Sidebar
export const Sidebar = forwardRef(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div ref={ref} className={cn("flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground", className)} {...props}>
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent className="w-72 bg-sidebar p-0 text-sidebar-foreground" side={side}>
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div ref={ref} data-state={state} data-collapsible={state === "collapsed" ? collapsible : ""} data-variant={variant} data-side={side} className={cn("hidden md:flex flex-col text-sidebar-foreground", className)} {...props}>
      <div className="relative h-screen w-64 bg-transparent" />
      <div className="fixed inset-y-0 z-10 h-screen w-64 bg-sidebar">{children}</div>
    </div>
  );
});

// Sidebar Trigger
export const SidebarTrigger = forwardRef(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  return (
    <Button ref={ref} variant="ghost" size="icon" className={cn("h-7 w-7", className)} onClick={(e) => { onClick?.(e); toggleSidebar(); }} {...props}>
      <PanelLeft />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
});

// Sidebar Input
export const SidebarInput = forwardRef(({ className, ...props }, ref) => (
  <Input ref={ref} className={cn("h-8 w-full bg-background shadow-none", className)} {...props} />
));

// Sidebar Header/Footer/Content/Group
export const SidebarHeader = forwardRef(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col gap-2 p-2", className)} {...props} />);
export const SidebarFooter = forwardRef(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-col gap-2 p-2", className)} {...props} />);
export const SidebarContent = forwardRef(({ className, ...props }, ref) => <div ref={ref} className={cn("flex flex-1 flex-col gap-2 overflow-auto", className)} {...props} />);
export const SidebarGroup = forwardRef(({ className, ...props }, ref) => <div ref={ref} className={cn("relative flex w-full flex-col p-2", className)} {...props} />);
export const SidebarGroupLabel = forwardRef(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "div";
  return <Comp ref={ref} className={cn("flex h-8 items-center text-xs font-medium text-sidebar-foreground/70 px-2", className)} {...props} />;
});

// Sidebar Menu
export const SidebarMenu = forwardRef(({ className, ...props }, ref) => <ul ref={ref} className={cn("flex flex-col gap-1", className)} {...props} />);
export const SidebarMenuItem = forwardRef(({ className, ...props }, ref) => <li ref={ref} className={cn("relative group", className)} {...props} />);
export const SidebarMenuButton = forwardRef(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn("flex w-full items-center gap-2 px-2 py-1 rounded-md hover:bg-sidebar-hover", className)} {...props} />;
});
export const SidebarMenuAction = forwardRef(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp ref={ref} className={cn("absolute right-1 top-1 flex w-5 h-5 items-center justify-center", className)} {...props} />;
});
export const SidebarMenuBadge = forwardRef(({ className, ...props }, ref) => <div ref={ref} className={cn("absolute right-1 flex items-center justify-center px-1 text-xs font-medium", className)} {...props} />);
export const SidebarMenuSkeleton = forwardRef(({ className, showIcon = false, ...props }, ref) => (
  <div ref={ref} className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)} {...props}>
    {showIcon && <Skeleton className="w-4 h-4" />}
    <Skeleton className="h-4 flex-1" />
  </div>
));
export const SidebarMenuSub = forwardRef(({ className, ...props }, ref) => <ul ref={ref} className={cn("flex flex-col gap-1 pl-2 border-l border-sidebar-border", className)} {...props} />);
export const SidebarMenuSubItem = forwardRef(({ ...props }, ref) => <li ref={ref} {...props} />);
export const SidebarMenuSubButton = forwardRef(({ className, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";
  return <Comp ref={ref} className={cn("flex h-7 items-center gap-2 px-2 rounded-md hover:bg-sidebar-hover", className)} {...props} />;
});
