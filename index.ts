function fibonacci(n: number): number[] {
    if (n < 0) {
        throw new Error("n must be non-negative");
    }

    const sequence: number[] = [];
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        sequence.push(a);
        const next = a + b;
        a = b;
        b = next;
    }

    return sequence;
}

console.log(fibonacci(10));