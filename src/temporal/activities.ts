/* eslint-disable @typescript-eslint/require-await */

// This is a simple activity that creates a greeting.
// In a real app, this is where you'd make API calls, database queries, etc.
export async function createGreeting(name: string): Promise<string> {
  console.log(`Saying hello to: ${name}`);
  return `Hello, ${name}!`;
}

export async function createGoodBye(name: string): Promise<string> {
  console.log(`Saying goodbye to: ${name}`);
  return `Goodbye, ${name}!`;
}
