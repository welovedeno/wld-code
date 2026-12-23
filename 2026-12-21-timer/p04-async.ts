async function main() {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Tick!");
        resolve("Done");
    }, 1000);
  });

  console.log("Promise created");

  const value = await promise;
  console.log(`Promise resolved with value: ${value}`);
}

await main();
