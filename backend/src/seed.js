import { prisma } from "./prisma.js";

async function main() {
  await prisma.quote.createMany({
    data: [
      {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
      },
      {
        text: "Do not wait for the right time. Make the time right.",
        author: "Unknown",
      },
      {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
      },
      {
        text: "Your future is created by what you do today, not tomorrow.",
        author: "Robert Kiyosaki",
      },
      {
        text: "It always seems impossible until it’s done.",
        author: "Nelson Mandela",
      },
      {
        text: "Don’t let yesterday take up too much of today.",
        author: "Will Rogers",
      },
      {
        text: "Hardships often prepare ordinary people for an extraordinary destiny.",
        author: "C.S. Lewis",
      },
      {
        text: "Dream big. Start small. Act now.",
        author: "Robin Sharma",
      },
      {
        text: "Discipline is choosing between what you want now and what you want most.",
        author: "Abraham Lincoln",
      },
      {
        text: "You don’t have to be great to start, but you have to start to be great.",
        author: "Zig Ziglar",
      },
      {
        text: "Life is 10% what happens to you and 90% how you react to it.",
        author: "Charles R. Swindoll",
      },
      {
        text: "Small steps every day lead to big changes over time.",
        author: "Unknown",
      },
    ],
  });

  console.log("Motivational quotes seeded ✅");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
