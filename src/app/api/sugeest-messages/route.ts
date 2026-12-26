const suggestions = [
  "What is one thing you appreciate about me?",
  "What is a small goal I should work toward this week?",
  "What is something new you think I should try?",
];

export async function GET() {
  return Response.json({ success: true, suggestions });
}
