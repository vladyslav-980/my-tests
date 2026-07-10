const getMessage = (): Promise<string> => {
    return new Promise((resolve) =>{
        setTimeout(() => resolve("Hello, wasaap!"), 1000);
    });
};

getMessage().then(result => console.log(result));