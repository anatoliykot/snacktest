const emojis: Record<string, string[]> = {
  happy: ["😀", "😁", "😂", "🤣", "😊", "😄", "😃", "🥰", "😍", "🤩"],
  sad: ["😢", "😭", "😞", "😔", "🥺", "😿", "💔", "😩", "😫", "🙁"],
  animals: ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯"],
  food: ["🍕", "🍔", "🌮", "🍣", "🍩", "🍪", "🎂", "🍉", "🍓", "🥑"],
  nature: ["🌸", "🌺", "🌻", "🌿", "🍀", "🌈", "⭐", "🌙", "☀️", "🔥"],
  hands: ["👍", "👎", "👋", "🤝", "👏", "🙌", "✌️", "🤞", "💪", "🙏"],
  hearts: ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "💖", "💝"],
};

function getRandomEmoji(category?: string): string {
  if (category && emojis[category]) {
    const list = emojis[category];
    return list[Math.floor(Math.random() * list.length)];
  }
  const allEmojis = Object.values(emojis).flat();
  return allEmojis[Math.floor(Math.random() * allEmojis.length)];
}

function getRandomEmojis(count: number, category?: string): string[] {
  return Array.from({ length: count }, () => getRandomEmoji(category));
}

function getCategories(): string[] {
  return Object.keys(emojis);
}

// Demo
console.log("Random emoji:", getRandomEmoji());
console.log("Random happy emoji:", getRandomEmoji("happy"));
console.log("5 random animal emojis:", getRandomEmojis(5, "animals").join(" "));
console.log("Available categories:", getCategories().join(", "));

export { getRandomEmoji, getRandomEmojis, getCategories, emojis };

console.log('test')