import { ogSize, shareImage } from "../og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "About Kaka, independent Android developer";

export default function Image() {
  return shareImage({ title: "Hey, I’m Kaka. I make small Android apps.", label: "About", images: ["/assets/kaka-laptop.svg"] });
}
