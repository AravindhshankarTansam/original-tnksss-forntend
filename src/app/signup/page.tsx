// app/signup/page.tsx

import SignupPage from "./SignupClient"; // <-- move your component into a separate client file
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up Page | tnksss",
  description: "This is Sign Up Page for Startup Nextjs Template",
};

export default function Page() {
  return <SignupPage />;
}
