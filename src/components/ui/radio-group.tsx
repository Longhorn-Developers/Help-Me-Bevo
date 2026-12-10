import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

import { cn } from "@/lib/utils";

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("inline-flex rounded-md bg-[#505050]/50 p-0.5", className)}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "focus-visible:ring-ring/50 h-5 cursor-pointer rounded-sm px-2 text-xs font-bold text-neutral-300 transition-colors outline-none hover:text-white focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#BF5700] data-[state=checked]:text-white",
        className,
      )}
      {...props}
    />
  );
}

export { RadioGroup, RadioGroupItem };
