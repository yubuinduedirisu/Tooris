"use client";
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (<main><h1>Something went wrong</h1><p>Tooris: An error occurred. Please try again.</p><button onClick={() => reset()}>Try again</button></main>);
}
