async function runSequential(tasks, delay) {
  let results = [];

  for (let i = 0; i < tasks.length; i++) {
    try {
      let res = await tasks[i]();
      results.push(res);

      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });
    } catch (err) {
      break; 
    }
  }

  return results;
}



let tasks = [
  () => Promise.resolve("Task1"),
  () => Promise.resolve("Task2"),
  () => Promise.resolve("Task3")
];

runSequential(tasks, 1000).then(console.log);
