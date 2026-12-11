import fs from "fs";
import path from "path";
import { HeroSectionClient } from "./hero-client";

export function Hero() {
  const hasImage = fs.existsSync(
    path.join(process.cwd(), "public/images/Doomhero.png")
  );
  return <HeroSectionClient hasImage={hasImage} />;
}
