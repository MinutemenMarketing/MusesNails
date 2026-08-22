import fs from "node:fs";
import path from "node:path";

/*
  Drop-in logo support.

  Put the logo at  public/images/logo.(png|svg|jpg|jpeg|webp)  and it is picked
  up automatically at build time — it appears in the header top-left and
  becomes the favicon. No code changes needed.

  Until that file exists, the header falls back to the text wordmark and the
  site uses the default icon, so nothing breaks in the meantime.

  Dimensions are read straight out of the file so <Image> gets real width and
  height and the header never shifts as the logo loads.
*/

export type Logo = {
  src: string;
  width: number;
  height: number;
  /** MIME type, for the favicon link. */
  type: string;
};

const CANDIDATES = [
  { file: "logo.svg", type: "image/svg+xml" },
  { file: "logo.png", type: "image/png" },
  { file: "logo.webp", type: "image/webp" },
  { file: "logo.jpg", type: "image/jpeg" },
  { file: "logo.jpeg", type: "image/jpeg" },
] as const;

function pngSize(buf: Buffer) {
  // PNG: 8-byte signature, then a length+"IHDR" chunk with width/height.
  if (buf.length < 24) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf: Buffer) {
  // Walk the marker segments looking for a Start Of Frame.
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    const isSOF =
      marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isSOF) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + buf.readUInt16BE(offset + 2);
  }
  return null;
}

function svgSize(buf: Buffer) {
  const head = buf.toString("utf8", 0, 2048);
  const viewBox = head.match(/viewBox\s*=\s*["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (viewBox) {
    return { width: Math.round(+viewBox[1]), height: Math.round(+viewBox[2]) };
  }
  const w = head.match(/\bwidth\s*=\s*["']\s*([\d.]+)/i);
  const h = head.match(/\bheight\s*=\s*["']\s*([\d.]+)/i);
  if (w && h) return { width: Math.round(+w[1]), height: Math.round(+h[1]) };
  return null;
}

let cached: Logo | null | undefined;

export function getLogo(): Logo | null {
  if (cached !== undefined) return cached;

  for (const candidate of CANDIDATES) {
    const abs = path.join(process.cwd(), "public", "images", candidate.file);
    if (!fs.existsSync(abs)) continue;

    let size: { width: number; height: number } | null = null;
    try {
      const buf = fs.readFileSync(abs);
      if (candidate.type === "image/png") size = pngSize(buf);
      else if (candidate.type === "image/jpeg") size = jpegSize(buf);
      else if (candidate.type === "image/svg+xml") size = svgSize(buf);
    } catch {
      size = null;
    }

    // A square fallback keeps the layout stable for formats we do not parse
    // (webp) or a file we could not read.
    cached = {
      src: `/images/${candidate.file}`,
      width: size?.width ?? 512,
      height: size?.height ?? 512,
      type: candidate.type,
    };
    return cached;
  }

  cached = null;
  return cached;
}
