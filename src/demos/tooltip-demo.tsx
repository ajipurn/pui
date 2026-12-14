import { useState } from "react";
import { IconStar } from "@tabler/icons-react";
import { Button } from "@/components/pui/button/button";
import { Tooltip } from "@/components/pui/tooltip/tooltip";

export function TooltipDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <Tooltip content={saved ? "Remove from favorites" : "Add to favorites"} closeOnClick={false}>
      <Button variant="secondary" aria-pressed={saved} onClick={() => setSaved(!saved)}>
        <IconStar size="1.1em" aria-hidden fill={saved ? "currentColor" : "none"} /> Favorite
      </Button>
    </Tooltip>
  );
}
