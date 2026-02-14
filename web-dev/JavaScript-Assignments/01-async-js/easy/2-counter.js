// ## Counter without setInterval

// Without using setInterval, try to code a counter in Javascript. There is a hint at the bottom of the file if you get stuck.

// (Hint: setTimeout)

function hello() {
  console.log("hello");
}

function setIntervalCustom(fun, time) {
  setTimeout(() => {
    fun();
    setIntervalCustom(fun, time);
  }, time * 1000);
}

setIntervalCustom(hello, 1);
