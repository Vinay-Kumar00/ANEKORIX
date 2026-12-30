import { login } from "../actions";
export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (<form action={login} className="wrap !max-w-sm py-20 grid gap-3"><h2>Admin login</h2>
    {error && <p role="alert">{error === "denied" ? "This account isn’t an administrator." : "Wrong email or password."}</p>}
    <input className="field" name="email" type="email" placeholder="Email" required />
    <input className="field" name="password" type="password" placeholder="Password" required />
    <button className="btn">Log in</button></form>);
}
