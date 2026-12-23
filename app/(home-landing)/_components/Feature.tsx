import { cn } from "@/lib/utils";
import {
  BrainIcon,
  CodeIcon,
  CoinsIcon,
  DatabaseIcon,
  Edit3Icon,
  EyeIcon,
  FileJson2Icon,
  GlobeIcon,
  Link2Icon,
  MouseIcon,
  MousePointerClick,
  SendIcon,
  TextIcon,
} from "lucide-react";
import React from "react";

const features = [
  {
    title: "Launch Browser",
    description:
      "Initiates a headless browser instance to open any target URL and start your scraping pipeline.",
    credits: 5,
    icon: <GlobeIcon className="h-5 w-5 stroke-pink-400" />,
    iconBgClass: "bg-pink-500/10 border-pink-500/20",
    hoverChipClassName: "group-hover/feature:bg-pink-500",
  },
  {
    title: "Page to HTML",
    description:
      "Extracts the full rendered HTML of the active page for selector parsing or AI extraction.",
    credits: 2,
    icon: <CodeIcon className="h-5 w-5 stroke-rose-400" />,
    iconBgClass: "bg-rose-500/10 border-rose-500/20",
    hoverChipClassName: "group-hover/feature:bg-rose-500",
  },
  {
    title: "Extract Text",
    description:
      "Retrieves clean text content from HTML elements using CSS selectors via Cheerio.",
    credits: 2,
    icon: <TextIcon className="h-5 w-5 stroke-rose-400" />,
    iconBgClass: "bg-rose-500/10 border-rose-500/20",
    hoverChipClassName: "group-hover/feature:bg-rose-500",
  },
  {
    title: "Extract Data via AI",
    description:
      "Uses OpenAI (gpt-4o-mini) with your encrypted credential to turn HTML into structured JSON.",
    credits: 3,
    icon: <BrainIcon className="h-5 w-5 stroke-emerald-400" />,
    iconBgClass: "bg-emerald-500/10 border-emerald-500/20",
    hoverChipClassName: "group-hover/feature:bg-emerald-500",
  },
  {
    title: "Fill Input",
    description:
      "Types values into form fields matched by CSS selectors to automate searches and filters.",
    credits: 1,
    icon: <Edit3Icon className="h-5 w-5 stroke-orange-400" />,
    iconBgClass: "bg-orange-500/10 border-orange-500/20",
    hoverChipClassName: "group-hover/feature:bg-orange-500",
  },
  {
    title: "Click Element",
    description:
      "Simulates clicking buttons, links, or controls to trigger navigation and dynamic states.",
    credits: 1,
    icon: <MousePointerClick className="h-5 w-5 stroke-orange-400" />,
    iconBgClass: "bg-orange-500/10 border-orange-500/20",
    hoverChipClassName: "group-hover/feature:bg-orange-500",
  },
  {
    title: "Scroll to Element",
    description:
      "Scrolls the viewport smoothly to target elements so lazy-loaded content renders properly.",
    credits: 1,
    icon: <MouseIcon className="h-5 w-5 stroke-orange-400" />,
    iconBgClass: "bg-orange-500/10 border-orange-500/20",
    hoverChipClassName: "group-hover/feature:bg-orange-500",
  },
  {
    title: "Wait for Element",
    description:
      "Pauses execution until a target CSS selector becomes visible or hidden on the page.",
    credits: 1,
    icon: <EyeIcon className="h-5 w-5 stroke-amber-400" />,
    iconBgClass: "bg-amber-500/10 border-amber-500/20",
    hoverChipClassName: "group-hover/feature:bg-amber-500",
  },
  {
    title: "Navigate to URL",
    description:
      "Navigates the active browser session to a new URL while preserving session state.",
    credits: 2,
    icon: <Link2Icon className="h-5 w-5 stroke-sky-400" />,
    iconBgClass: "bg-sky-500/10 border-sky-500/20",
    hoverChipClassName: "group-hover/feature:bg-sky-500",
  },
  {
    title: "Read JSON",
    description:
      "Extracts a specific property from a JSON payload for branching or downstream steps.",
    credits: 1,
    icon: <FileJson2Icon className="h-5 w-5 stroke-violet-400" />,
    iconBgClass: "bg-violet-500/10 border-violet-500/20",
    hoverChipClassName: "group-hover/feature:bg-violet-500",
  },
  {
    title: "Build JSON",
    description:
      "Creates or updates keys inside a JSON object to assemble clean, ready-to-send payloads.",
    credits: 1,
    icon: <DatabaseIcon className="h-5 w-5 stroke-violet-400" />,
    iconBgClass: "bg-violet-500/10 border-violet-500/20",
    hoverChipClassName: "group-hover/feature:bg-violet-500",
  },
  {
    title: "Deliver via Webhook",
    description:
      "POSTs your final structured JSON payload directly to any external API or webhook URL.",
    credits: 1,
    icon: <SendIcon className="h-5 w-5 stroke-blue-400" />,
    iconBgClass: "bg-blue-500/10 border-blue-500/20",
    hoverChipClassName: "group-hover/feature:bg-blue-500",
  },
];

export function FeaturesSection() {
  return (
    <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/60 md:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  credits,
  icon,
  iconBgClass,
  index,
  hoverChipClassName,
}: {
  title: string;
  description: string;
  credits: number;
  icon: React.ReactNode;
  iconBgClass: string;
  index: number;
  hoverChipClassName: string;
}) => {
  return (
    <div
      className={cn(
        "group/feature relative flex flex-col border-b border-white/10 p-7 transition-colors hover:bg-white/[0.03]",
        index % 2 === 0 ? "md:border-r" : "md:border-r-0",
        index % 4 !== 3 ? "lg:border-r" : "lg:border-r-0",
        index >= 8 && "lg:border-b-0",
        index >= 10 && "md:border-b-0",
        index === 11 && "border-b-0"
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/[0.06] to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100" />
      <div className="relative z-10 mb-5 flex items-center justify-between">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg border",
            iconBgClass
          )}
        >
          {icon}
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-neutral-300">
          <CoinsIcon className="h-3 w-3 text-primary" />
          {credits}
        </span>
      </div>
      <div className="relative z-10 mb-2 text-base font-semibold">
        <div
          className={cn(
            "absolute -left-7 inset-y-0 h-5 w-1 origin-center rounded-r-full bg-neutral-700 transition-all duration-200 group-hover/feature:h-6",
            hoverChipClassName
          )}
        />
        <span className="inline-block text-neutral-100 transition duration-200 group-hover/feature:translate-x-1">
          {title}
        </span>
      </div>
      <p className="relative z-10 text-sm leading-relaxed text-neutral-400">
        {description}
      </p>
    </div>
  );
};
