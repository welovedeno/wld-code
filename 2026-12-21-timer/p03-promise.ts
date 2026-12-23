function main() {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
        console.log("Tick!");
        resolve("Done");
    }, 1000);
  });

  console.log("Promise created");

  promise.then((value) => {
    console.log(`Promise resolved with value: ${value}`);
  });

  console.log("After then");
}

main();
