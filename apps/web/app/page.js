import { greeting } from "@fixture/greeting";

export const dynamic = "force-dynamic";

export default function Page() {
  return <main><h1>{greeting("web")}</h1></main>;
}
