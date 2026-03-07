/*
What we'll cover in this file using Bun's File API:

1. Reading Files
2. Reading JSON Files
3. Writing Files
4. File Metadata
5. Streaming large files

*/



import path from 'path';
const filePath = path.join(import.meta.dir, "data.txt");


// 1. Reading Files
const file = Bun.file(filePath);
const text = await file.text();
console.log(text);

// 2. Reading JSON Files
const jsonFilePath = path.join(import.meta.dir, "data.json");
const jsonFile = Bun.file(jsonFilePath);
const jsonData = await jsonFile.json();
console.log(jsonData);


// 3. Writing Files 
// a. Writing text to a file
const newFilePath = path.join(import.meta.dir, "output.txt");
await Bun.write(newFilePath, "This is some new data written to the file!");

// b. Writing JSON data to a file
const newJsonFilePath = path.join(import.meta.dir, "output.json");
const jsonDataToWrite = { name: "Bun", version: "0.1" };
await Bun.write(newJsonFilePath, JSON.stringify(jsonDataToWrite, null, 2));


// Extra: Copying a file
const copyFilePath = path.join(import.meta.dir, "copy_of_data.txt");
await Bun.write(copyFilePath, file);


// 4. Reading file metadata
console.log(file.name);
console.log(file.size);
console.log(file.type);


// 5. Streaming large files

/*

video streaming
file uploads
log processing

*/
const largeFilePath = path.join(import.meta.dir, "large.txt");
const largeFile = Bun.file(largeFilePath);

const stream = largeFile.stream();

for await (const chunk of stream) {
    console.log(chunk);
}


// Extra - File Exist Check
if(await file.exists()) {
    console.log("File exists!");
} else {
    console.log("File does not exist.");
}