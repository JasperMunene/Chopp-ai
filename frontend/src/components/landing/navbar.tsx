import { auth } from "~/server/auth";
import NavBarClient from "./navbar-client";

export default async function NavBar() {
  const session = await auth();

  return <NavBarClient session={session} />;
}
