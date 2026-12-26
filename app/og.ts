import { join } from "node:path";
import sharp, { type OverlayOptions } from "sharp";

export const ogSize = { width: 1200, height: 630 };

type Card = { title: string; label: string; background?: string; color?: string; images?: string[] };

const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// og-font.ttf holds only basic Latin, curly quotes, dashes and ₹. Add glyphs before using others in a title.
async function text(value: string, color: string, size: number, width?: number) {
  return sharp({
    text: {
      text: `<span foreground="${color}">${escapeXml(value)}</span>`,
      font: `Google Sans Bold ${size}`,
      fontfile: join(process.cwd(), "app/og-font.ttf"),
      rgba: true,
      width,
      dpi: 72,
    },
  }).png().toBuffer({ resolveWithObject: true });
}

const box = (width: number, height: number, radius: number, fill: string) =>
  Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="${fill}"/></svg>`);

async function picture(path: string) {
  const { data, info } = await sharp(join(process.cwd(), "public", path)).resize({ height: 510 }).png().toBuffer({ resolveWithObject: true });
  const rounded = await sharp(data).composite([{ input: box(info.width, info.height, 28, "#000"), blend: "dest-in" }]).png().toBuffer();
  return { input: rounded, width: info.width };
}

/** Drawn with sharp: next/og in Next 15.1 cannot build on Windows. */
export async function shareImage({ title, label, background = "#EDECEA", color = "#11140E", images = [] }: Card) {
  const [name, address, heading, ...pictures] = await Promise.all([
    text(label, "#11140E", 30),
    text("heykakaa.com", color, 28),
    text(title, color, title.length > 48 ? 58 : 70, images.length ? 600 : 1060),
    ...images.map(picture),
  ]);
  const layers: OverlayOptions[] = pictures.map(({ input, width }, index) => ({
    input,
    left: ogSize.width - 50 - width - (pictures.length - 1 - index) * 150,
    top: pictures.length === 1 ? 60 : 36 + index * 48,
  }));
  layers.push(
    { input: box(name.info.width + 40, 56, 14, "#B8FF5C"), left: 60, top: 56 },
    { input: name.data, left: 80, top: 56 + Math.round((56 - name.info.height) / 2) },
    { input: heading.data, left: 60, top: Math.round((ogSize.height - heading.info.height) / 2) + 14 },
    { input: address.data, left: 60, top: 548 },
  );
  const png = await sharp({ create: { ...ogSize, channels: 3, background } }).composite(layers).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
