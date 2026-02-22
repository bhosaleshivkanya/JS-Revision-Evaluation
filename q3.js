function mySetInterval(callback, delay) {
  let timerId;

  function run() {
    timerId = setTimeout(() => {
      callback();
      run();
    }, delay);
  }

  run();
  return timerId;
}

function myClearInterval(id) {
  clearTimeout(id);
}


let id = mySetInterval(() => {
  console.log("Hello");
}, 1000);

setTimeout(() => {
  myClearInterval(id);
  console.log("Stopped");
}, 4000);