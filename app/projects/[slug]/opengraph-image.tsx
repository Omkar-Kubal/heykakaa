import { androidApps, findApp, type AppId } from "@/lib/android-apps";
import { ogSize, shareImage } from "../../og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Android app by HeyKakaa";

const colours: Record<AppId, [background: string, color: string]> = {
  spend: ["#0C0C0B", "#F4F2EE"],
  tasks: ["#2B55F5", "#FFFFFF"],
  rooko: ["#FFCF66", "#0B0B0B"],
  nag: ["#F86026", "#17130F"],
  dog: ["#B9CBDC", "#1D1B19"],
  rock: ["#3A2A7C", "#FFFFFF"],
  slot: ["#DCE8EB", "#0F2D36"],
};

export function generateStaticParams() {
  return androidApps.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const app = findApp((await params).slug)!;
  const [background, color] = colours[app.id];
  return shareImage({ title: app.heading, label: app.name, background, color, images: [app.shots[1], app.shots[0]] });
}
