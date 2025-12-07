import React from "react";
import { Card } from "../components/ui/card";
import { cn } from "../lib/utils";

/**
 * StatCard Component
 * @param {string} title - The title of the stat
 * @param {string|number} value - The main value
 * @param {React.ElementType} icon - Optional icon component
 * @param {object|null} trend - Optional trend { isPositive: boolean, value: string|number }
 * @param {string} subtitle - Optional subtitle
 * @param {string} className - Additional classes
 */
export function StatCard({ title, value, icon: Icon, trend, subtitle, className }) {
  return (
    <Card className={cn("p-6 bg-blue-800 text-gray-100 shadow-lg rounded-lg", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-300">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>

          {subtitle && (
            <p className="text-xs text-gray-400">{subtitle}</p>
          )}

          {trend && (
            <p
              className={cn(
                "text-sm font-medium",
                trend.isPositive ? "text-green-400" : "text-red-400"
              )}
            >
              {trend.isPositive ? "+" : "-"} {trend.value}
            </p>
          )}
        </div>

        {Icon && (
          <div className="rounded-lg bg-cyan-500/20 p-3 flex items-center justify-center">
            <Icon className="h-6 w-6 text-cyan-400" />
          </div>
        )}
      </div>
    </Card>
  );
}
