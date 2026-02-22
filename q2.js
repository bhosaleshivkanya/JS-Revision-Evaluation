function createRateLimiter(limit, interval) {
  let count = 0; // private

  setInterval(() => {
    count = 0; // reset after interval
  }, interval);

  return function () {
    if (count < limit) {
      count++;
      return "Allowed";
    } else {
      return "Blocked";
    }
  };
}


// TEST
let limiter = createRateLimiter(2, 3000);

console.log(limiter()); 
console.log(limiter());
console.log(limiter()); 