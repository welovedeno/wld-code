function main() {
  const interval = 1000; // 1000ms = 1s
  setInterval(() => {
    const now = new Date();
    console.log(`now: ${now.toString()}`);
  }, interval);
}

main();
