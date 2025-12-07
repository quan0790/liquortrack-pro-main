import { GripVertical } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";
import { cn } from "../../lib/utils";

// Panel Group
export const ResizablePanelGroup = ({ className, ...props }) => (
  <ResizablePrimitive.PanelGroup
    className={cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className)}
    {...props}
  />
);

// Individual Panel
export const ResizablePanel = ResizablePrimitive.Panel;

// Resize Handle
export const ResizableHandle = ({ withHandle, className, ...props }) => (
  <ResizablePrimitive.PanelResizeHandle
    className={cn(
      "relative flex w-px items-center justify-center bg-border " +
      "after:absolute after:top-1/2 after:h-1 after:w-1 after:-translate-x-1/2 " +
      "data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:h-px " +
      "focus-visible:outline-none",
      className
    )}
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
        <GripVertical className="h-2.5 w-2.5" />
      </div>
    )}
  </ResizablePrimitive.PanelResizeHandle>
);
