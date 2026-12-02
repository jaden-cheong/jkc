import { site } from "@/content/site";
import { ogSize, tagCard } from "@/lib/og";

export const alt = `${site.label}, ${site.owner}'s product portfolio`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return tagCard({
    eyebrow: site.owner,
    title: "Every piece started as a problem.",
    footer: site.announcement,
  });
}
