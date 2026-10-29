import Link from "next/link";

export default function NotFound() {
  return <div className="site-container not-found"><h1>404</h1><p>This page could not be found.</p><Link href="/" className="button">Home</Link></div>;
}
