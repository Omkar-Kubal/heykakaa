import { androidApps } from "@/lib/android-apps";
import { ogSize, shareImage } from "../og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Six Android apps by Kaka";

export default function Image() {
  return shareImage({ title: "Six Android apps. One job each.", label: "Apps", images: [androidApps[2].shots[0], androidApps[0].shots[0]] });
}
