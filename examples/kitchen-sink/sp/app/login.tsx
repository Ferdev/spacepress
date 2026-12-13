import { LoginForm } from "spacepress/app";
import { get_option } from "spacepress/server/wp";

export const metadata = { title: "Sign in" };

export default function Login() {
  return <section><h1>Sign in to the {String(get_option("blogname"))}</h1><LoginForm /></section>;
}
