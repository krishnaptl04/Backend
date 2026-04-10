const fs = require("fs")
const path = require("path")
const os = require("os");


console.log("NodeJS:", process.versions.node);
console.log("V8", process.versions.v8);
console.log("libuv:", process.versions.uv);
console.log("=" * 15)
console.log("libuv:", process.platform);
console.log("=======================");
console.log("CPU:", os.cpus().length);


console.log(typeof global);
console.log(typeof globalThis);

