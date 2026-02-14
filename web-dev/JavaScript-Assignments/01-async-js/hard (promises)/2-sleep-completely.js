/*
 * Write a function that halts the JS thread (make it busy wait) for a given number of milliseconds.
 * During this time the thread should not be able to do anything else.
 * the function should return a promise just like before
 */

function sleep(milliseconds) {
  now = new Date();
  const p = new Promise((resolve) => {
    console.log("before");
    while (new Date() - now < milliseconds);
  });
  return p;
}

sleep(1000);
console.log("after");

module.exports = sleep;
