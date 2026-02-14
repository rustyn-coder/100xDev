// ## File cleaner
// Read a file, remove all the extra spaces and write it back to the same file.

// For example, if the file input was
// ```
// hello     world    my    name   is       raman
// ```

// After the program runs, the output should be

// ```
// hello world my name is raman
// ```

const fs = require("fs");
function removeAllExtraSpaces(file) {
  // read the file content

  fs.readFile(file, "utf8", (err, value) => {
    // removing all the spaces

    const removeSpacedData = value
      .trim()
      .split(/\s{1,}/)
      .join(" ");

    console.log(typeof removeSpacedData);

    // write the data after removing all the spaces
    fs.writeFile(file, removeSpacedData, "utf-8", () => {
      console.log("updated");
    });
  });
}

removeAllExtraSpaces("a.txt");
