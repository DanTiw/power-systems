import Script from "next/script";
import { workspaceShell } from "../../../workspace-shell.js";

export default function WorkspacePage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: workspaceShell }} />
      <Script src="/workspace-app.js" strategy="lazyOnload" />
    </>
  );
}
