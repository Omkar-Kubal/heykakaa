import { videoCover } from "@/lib/series";
import { ogSize, shareImage } from "../og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Watch me build an Android app, day by day";

export default function Image() {
  return shareImage({ title: "Watch me build an Android app, day by day.", label: "Build series", images: [videoCover("day-9")] });
}
