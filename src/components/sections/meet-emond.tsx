import fs from "fs";
import path from "path";
import { MeetEmondClient } from "./meet-emond-client";

export function MeetEmond() {
  const hasImage = fs.existsSync(
    path.join(process.cwd(), "public/images/meetmepic.png")
  );
  return <MeetEmondClient hasImage={hasImage} />;
}
