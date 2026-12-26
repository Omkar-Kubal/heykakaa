import { videoCover } from "@/lib/series";
import { ogSize, shareImage } from "../../og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "How to write a PRD and SRS for an Android app";

export default function Image() {
  return shareImage({ title: "How to write a PRD and SRS for an Android app", label: "Guide", images: [videoCover("day-3")] });
}
