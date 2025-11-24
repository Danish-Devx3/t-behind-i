import Link from "next/link";
import { Button } from "~/components/ui/button";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>
      <Link href="/about">Go to About Page</Link>
      <Button>hey</Button>
    </div>
  );
}
