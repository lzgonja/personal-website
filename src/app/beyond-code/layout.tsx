import type { ReactNode } from "react";

import "./beyond-code.css";

export default function BeyondCodeLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <div className="beyond-code-page">{children}</div>;
}
