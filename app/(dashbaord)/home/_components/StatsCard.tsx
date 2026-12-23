import { LucideIcon } from "lucide-react";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ReactCountUpWrapper from "@/components/ReactCountUpWrapper";

interface Props {
  title: string;
  value: number;
  icon: LucideIcon;
}

function StatsCard(props: Props) {
  return (
    <Card className="relative flex h-full flex-col justify-between overflow-hidden border transition-colors hover:border-primary/40">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {props.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="text-3xl font-bold tabular-nums text-primary">
          <ReactCountUpWrapper value={props.value} />
        </div>
      </CardContent>
      <props.icon
        size={112}
        className="pointer-events-none absolute -bottom-5 -right-5 stroke-primary opacity-10"
      />
    </Card>
  );
}

export default StatsCard;
