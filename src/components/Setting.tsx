import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import Tooltip from "./Tooltip";
import { useState, useEffect } from "react";
import type { FrequencyMode } from "@/lib/storage";

interface SettingProps {
  name: string;
  tooltip?: string;
}

interface ToggleSettingProps extends SettingProps {
  storageKey?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

interface SliderSettingProps extends SettingProps {
  storageKey?: string;
  min?: number;
  max?: number;
  value?: number[];
  onChange?: (value: number[]) => void;
}

interface FrequencySettingProps {
  name: string;
  mode: FrequencyMode;
  every: number;
  chance: number;
  onModeChange: (mode: FrequencyMode) => void;
  onEveryChange: (every: number) => void;
  onChanceChange: (chance: number) => void;
}

const MAX_EVERY = 99;

const isValidEvery = (value: number) =>
  Number.isInteger(value) && value >= 1 && value <= MAX_EVERY;

const frequencySummary = (mode: FrequencyMode, every: number, chance: number) => {
  if (mode === "random") return `${chance}%`;
  return every === 1 ? "Always" : `1 in ${every}`;
};

const ToggleSetting = (props: ToggleSettingProps) => {
  const [checked, setChecked] = useState(props.checked ?? false);

  useEffect(() => {
    if (props.checked !== undefined) {
      setChecked(props.checked);
    }
  }, [props.checked]);

  const handleChange = (newChecked: boolean) => {
    setChecked(newChecked);
    props.onChange?.(newChecked);
  };

  return (
    <div className="flex w-full flex-row items-center justify-between">
      <span className="text-left font-bold text-white">
        {props.name}{" "}
        {props.tooltip && (
          <Tooltip content={props.tooltip}>
            <span className="ml-0.5 cursor-help">&#9432;</span>
          </Tooltip>
        )}
      </span>
      <Switch checked={checked} onCheckedChange={handleChange} />
    </div>
  );
};

const SliderSetting = (props: SliderSettingProps) => {
  const [value, setValue] = useState(props.value ?? [50]);

  useEffect(() => {
    if (props.value !== undefined) {
      setValue(props.value);
    }
  }, [props.value]);

  const handleChange = (newValue: number[]) => {
    setValue(newValue);
    props.onChange?.(newValue);
  };

  return (
    <div className="flex w-full flex-row items-center justify-between gap-x-2">
      <span className="text-left font-bold text-white">
        {props.name}{" "}
        {props.tooltip && (
          <Tooltip content={props.tooltip}>
            <span className="ml-0.5 cursor-help">&#9432;</span>
          </Tooltip>
        )}
      </span>
      <Slider
        min={props.min}
        max={props.max}
        value={value}
        onValueChange={handleChange}
      />
    </div>
  );
};

const FrequencySetting = (props: FrequencySettingProps) => {
  const [everyDraft, setEveryDraft] = useState(String(props.every));

  useEffect(() => {
    setEveryDraft(String(props.every));
  }, [props.every]);

  const handleEveryChange = (draft: string) => {
    setEveryDraft(draft);
    const value = Number(draft);
    if (isValidEvery(value)) props.onEveryChange(value);
  };

  const summary = frequencySummary(props.mode, props.every, props.chance);

  return (
    <div className="flex h-6 w-full flex-row items-center justify-between">
      <span className="text-left font-bold text-white">{props.name}</span>
      <Dialog onOpenChange={() => setEveryDraft(String(props.every))}>
        <DialogTrigger asChild>
          <Button
            aria-label={`${props.name}: ${summary}`}
            className="h-5 bg-[#bf5700] px-2 py-0 text-xs font-bold tabular-nums"
          >
            {summary}
          </Button>
        </DialogTrigger>
        <DialogContent className="border-none bg-neutral-800 text-white shadow">
          <DialogHeader>
            <DialogTitle className="font-black">{props.name}</DialogTitle>
            <DialogDescription className="text-neutral-300">
              How often Bevo shows up when you submit
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <RadioGroup
              aria-label={props.name}
              className="flex w-full"
              value={props.mode}
              onValueChange={(mode) => props.onModeChange(mode as FrequencyMode)}
            >
              <RadioGroupItem className="h-7 flex-1 text-sm" value="every">
                Every
              </RadioGroupItem>
              <RadioGroupItem className="h-7 flex-1 text-sm" value="random">
                Random
              </RadioGroupItem>
            </RadioGroup>
            {props.mode === "every" ? (
              <div className="flex h-6 w-full flex-row items-center justify-center gap-x-2">
                <span className="font-bold text-white">Every</span>
                <Input
                  type="number"
                  min={1}
                  max={MAX_EVERY}
                  aria-label="Submits per animation"
                  aria-invalid={!isValidEvery(Number(everyDraft))}
                  className="h-6 w-10 [appearance:textfield] px-1 py-0 text-center font-bold text-white [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  value={everyDraft}
                  onChange={(e) => handleEveryChange(e.target.value)}
                  onBlur={() => setEveryDraft(String(props.every))}
                  onKeyDown={(e) => e.stopPropagation()}
                />
                <span className="font-bold text-white">
                  {props.every === 1 ? "submit" : "submits"}
                </span>
              </div>
            ) : (
              <div className="flex h-6 w-full flex-row items-center gap-x-2">
                <span className="font-bold text-white">Chance</span>
                <Slider
                  min={1}
                  max={100}
                  value={[props.chance]}
                  onValueChange={([chance]) => props.onChanceChange(chance)}
                />
                <span className="w-10 shrink-0 text-right font-bold text-white tabular-nums">
                  {props.chance}%
                </span>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export { ToggleSetting, SliderSetting, FrequencySetting };
