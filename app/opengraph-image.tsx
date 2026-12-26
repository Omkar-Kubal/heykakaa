import { androidApps } from "@/lib/android-apps";
import { ogSize, shareImage } from "./og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "HeyKakaa: I build Android apps and film the whole thing";

export default function Image() {
  return shareImage({ title: "I build Android apps and film the whole thing.", label: "HeyKakaa", images: [androidApps[1].shots[0], androidApps[3].shots[0]] });
}
