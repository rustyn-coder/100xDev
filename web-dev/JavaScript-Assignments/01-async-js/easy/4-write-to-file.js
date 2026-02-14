// ## Write to a file

// Using the fs library again, try to write to the contents of a file.
// You can use the fs library to as a black box, the goal is to understand async tasks.

const fs = require("fs");

function writeContentInFile(file, data) {
  const fd = fs.writeFile(file, data, { flag: "a" }, (err) => {
    try {
      console.log("write done");
    } catch (err) {
      console.log(error);
    }
  });
}

writeContentInFile("a.txt", " this is a boy");
