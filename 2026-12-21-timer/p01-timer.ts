function showTime() {
  const now = new Date();
  console.log(`now: ${now.toString()}`);
}

function main() {
  const interval = 1000; // 1000ms = 1s
  showTime();
  setInterval(showTime, interval);
}

main();
