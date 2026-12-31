import { prerenderToNodeStream } from "react-dom/static";
import App from "./App";

/** Renders one route to HTML, waiting for lazy-loaded pages. */
export async function render(path: string): Promise<string> {
  let failure: unknown;
  const { prelude } = await prerenderToNodeStream(<App ssrPath={path} />, {
    // A whole page must arrive inline, never as a fallback plus a script.
    progressiveChunkSize: Infinity,
    onError: (error) => {
      failure = error;
    },
  });
  let html = "";
  prelude.setEncoding("utf8");
  for await (const chunk of prelude) html += chunk;
  if (failure) throw failure;
  return html;
}
