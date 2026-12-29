function getMessage(): Promise<string> {
  return new Promise<string>((resolve) => {
    setTimeout(() => resolve("Hello from the Promise!"), 1000);
  });
}

getMessage().then((result) => console.log(result));
