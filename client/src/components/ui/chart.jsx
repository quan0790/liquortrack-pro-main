import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "../../lib/utils";

// Define light/dark themes
const THEMES = { light: "", dark: ".dark" };

// Context for chart configuration
const ChartContext = React.createContext(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

// Chart Container
const ChartContainer = React.forwardRef(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "ChartContainer";

// ChartStyle component for CSS variables
const ChartStyle = ({ id, config }) => {
  const colorConfig = Object.entries(config || {}).filter(([_, c]) => c.theme || c.color);
  if (!colorConfig.length) return null;

  const styleContent = Object.entries(THEMES)
    .map(([theme, prefix]) => {
      const rules = colorConfig
        .map(([key, itemConfig]) => {
          const color = itemConfig.theme?.[theme] || itemConfig.color;
          return color ? `--color-${key}: ${color};` : "";
        })
        .join("\n");
      return `${prefix} [data-chart=${id}] {${rules}}`;
    })
    .join("\n");

  return <style dangerouslySetInnerHTML={{ __html: styleContent }} />;
};

// Chart Tooltip Content
const ChartTooltipContent = React.forwardRef(
  (
    {
      active,
      payload,
      className,
      hideLabel = false,
      hideIndicator = false,
      labelKey,
      nameKey,
      formatter,
    },
    ref
  ) => {
    const { config } = useChart();

    if (!active || !payload?.length) return null;

    const tooltipLabel = !hideLabel ? (
      <div className="font-medium">{payload[0]?.name || payload[0]?.dataKey}</div>
    ) : null;

    return (
      <div
        ref={ref}
        className={cn(
          "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
          className
        )}
      >
        {tooltipLabel}
        {payload.map((item, index) => {
          const key = nameKey || item.name || item.dataKey || "value";
          const color = item.payload?.fill || item.color || "currentColor";
          return (
            <div key={index} className="flex items-center gap-2">
              {!hideIndicator && (
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
              )}
              <div className="flex-1 flex justify-between">
                <span>{config?.[key]?.label || item.name}</span>
                <span>{item.value?.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);
ChartTooltipContent.displayName = "ChartTooltipContent";

// Chart Legend Content
const ChartLegendContent = React.forwardRef(
  ({ className, payload, nameKey, hideIcon = false, verticalAlign = "bottom" }, ref) => {
    const { config } = useChart();
    if (!payload?.length) return null;

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-center gap-4",
          verticalAlign === "top" ? "pt-3" : "pb-3",
          className
        )}
      >
        {payload.map((item, index) => {
          const key = nameKey || item.dataKey || "value";
          const color = item.payload?.fill || item.color || "currentColor";
          return (
            <div key={index} className="flex items-center gap-1.5">
              {!hideIcon && <div className="h-2 w-2 rounded" style={{ backgroundColor: color }} />}
              {config?.[key]?.label || item.value}
            </div>
          );
        })}
      </div>
    );
  }
);
ChartLegendContent.displayName = "ChartLegendContent";

// Export Recharts primitives with wrappers
export {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
  ChartStyle,
  ChartContext,
  useChart,
  RechartsPrimitive,
};
