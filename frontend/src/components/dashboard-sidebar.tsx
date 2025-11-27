"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "~/lib/utils";
import {
  Home,
  Upload,
  Scissors,
  CreditCard,
  Settings,
  BarChart3,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

interface DashboardSidebarProps {
  credits: number;
}

const navigation = [
  {
    name: "Overview",
    href: "/dashboard",
    icon: Home,
  },
  {
    name: "Upload",
    href: "/dashboard/upload",
    icon: Upload,
  },
  {
    name: "Clip Library",
    href: "/dashboard/clips",
    icon: Scissors,
  },
  {
    name: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
];

const bottomNavigation = [
  {
    name: "Billing",
    href: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export function DashboardSidebar({ credits }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn(
      "flex h-screen flex-col bg-card/50 backdrop-blur-xl supports-[backdrop-filter]:bg-card/30 border-r border-border/20 transition-all duration-300 overflow-hidden shadow-xl",
      isCollapsed ? "w-20" : "w-64"
    )}>
      {/* Header with Logo and Collapse Button */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-border/10">
        <Link href="/dashboard" className="flex items-center space-x-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg group-hover:shadow-primary/25 transition-all duration-200">
            <Zap className="h-4 w-4 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <div className="font-sans text-lg font-bold tracking-tight">
              <span className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                chopp
              </span>
            </div>
          )}
        </Link>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 p-0 hover:bg-accent/50 rounded-xl transition-all duration-200"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Credits Display */}
      {!isCollapsed && (
        <div className="mx-4 mb-4 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/20 p-4 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Credits
              </p>
              <p className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                {credits}
              </p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 shadow-sm">
              Active
            </Badge>
          </div>
          <Button
            size="sm"
            className="mt-3 w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-primary/25 transition-all duration-200"
            asChild
          >
            <Link href="/dashboard/billing">
              <CreditCard className="mr-2 h-4 w-4" />
              Buy More
            </Link>
          </Button>
        </div>
      )}

      {/* Collapsed Credits Display */}
      {isCollapsed && (
        <div className="mx-2 mb-4 flex flex-col items-center">
          <div className="rounded-xl bg-gradient-to-br from-card to-card/50 border border-border/20 p-2 w-full text-center shadow-lg">
            <p className="text-lg font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              {credits}
            </p>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <nav className="flex-1 space-y-2 px-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 group relative overflow-hidden",
                isActive
                  ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                  : "text-foreground/80 hover:bg-accent/50 hover:text-foreground backdrop-blur-sm",
                isCollapsed ? "justify-center" : "space-x-3"
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <item.icon className={cn(
                "h-5 w-5 transition-all duration-200 group-hover:scale-110",
                isActive ? "text-primary-foreground" : "text-foreground/70"
              )} />
              {!isCollapsed && (
                <span className={cn(
                  "transition-all duration-200",
                  isActive ? "text-primary-foreground font-semibold" : "text-foreground/80"
                )}>
                  {item.name}
                </span>
              )}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-xl" />
              )}
            </Link>
          );
        })}
      </nav>

      <Separator className="mx-4 bg-border/20" />

      {/* Bottom Navigation */}
      <nav className="space-y-2 p-3 pb-4">
        {bottomNavigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 group relative overflow-hidden",
                isActive
                  ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg shadow-primary/25"
                  : "text-foreground/80 hover:bg-accent/50 hover:text-foreground backdrop-blur-sm",
                isCollapsed ? "justify-center" : "space-x-3"
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <item.icon className={cn(
                "h-5 w-5 transition-all duration-200 group-hover:scale-110",
                isActive ? "text-primary-foreground" : "text-foreground/70"
              )} />
              {!isCollapsed && (
                <span className={cn(
                  "transition-all duration-200",
                  isActive ? "text-primary-foreground font-semibold" : "text-foreground/80"
                )}>
                  {item.name}
                </span>
              )}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-xl" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
