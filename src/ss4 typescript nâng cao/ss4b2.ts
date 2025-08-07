let numbers: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3]
let average: number = 0;
for (const el of numbers) {
    average += el
}
console.log("Điểm trung bình: ",(average/numbers.length));
