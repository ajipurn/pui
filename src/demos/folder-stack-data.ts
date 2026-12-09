import type { FolderStackItem } from "@/components/pui/folder-stack/folder-stack";
import ceramicLamp from "./folder-stack-photos/ceramic-lamp.svg";
import linenThrow from "./folder-stack-photos/linen-throw.svg";
import loungeChair from "./folder-stack-photos/lounge-chair.svg";
import stonewareCups from "./folder-stack-photos/stoneware-cups.svg";
import terracottaWaves from "./folder-stack-photos/terracotta-waves.svg";
import walnutStool from "./folder-stack-photos/walnut-stool.svg";
import woolRug from "./folder-stack-photos/wool-rug.svg";

/**
 * The docs preview's moodboard: the five fanned titles and a count of seven, as the original shows them. The images
 * are local gradient placeholders in each photo's palette, so the demo needs no remote assets.
 */
export const MOODBOARD: FolderStackItem[] = [
  { id: "chair", src: loungeChair, alt: "Lounge chair placeholder", title: "lounge-chair.jpg" },
  { id: "lamp", src: ceramicLamp, alt: "Ceramic lamp placeholder", title: "ceramic-lamp.jpg" },
  { id: "waves", src: terracottaWaves, alt: "Terracotta waves placeholder", title: "terracotta-waves.jpg" },
  { id: "throw", src: linenThrow, alt: "Linen throw placeholder", title: "linen-throw.jpg" },
  { id: "cups", src: stonewareCups, alt: "Stoneware cups placeholder", title: "stoneware-cups.jpg" },
  { id: "stool", src: walnutStool, alt: "Walnut stool placeholder", title: "walnut-stool.jpg" },
  { id: "rug", src: woolRug, alt: "Wool rug placeholder", title: "wool-rug.jpg" },
];
