function isSafe(report: string): boolean {

    const numbers = report.split(' ').map(Number);
  
    // Flags to track if the sequence could still be increasing or decreasing
    let increasing = true;
    let decreasing = true;
  
    // Loop through each adjacent pair of numbers
    for (let i = 0; i < numbers.length - 1; i++) {
      const diff = numbers[i + 1] - numbers[i];
  
      if (diff > 0) decreasing = false;  // Not decreasing
      if (diff < 0) increasing = false;  // Not increasing
  
      if (Math.abs(diff) < 1 || Math.abs(diff) > 3) {
        return false; // Adjacent difference rule broken
      }
    }
  
    return increasing || decreasing;
  }
  
  // Example usage
  const reports = [
    "7 6 4 2 1",
    "1 2 7 8 9",
    "9 7 6 2 1",
    "1 3 2 4 5",
    "8 6 4 4 1",
    "1 3 6 7 9",
  ];
  
  let safeCount = 0;
  for (const r of reports) {
    if (isSafe(r)) safeCount++;
  }
  
  console.log(`Safe reports: ${safeCount}`); // Output: 2