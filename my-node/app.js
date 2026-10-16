// var num=5;
// var num2=10;
// var sum=num+num2;
// console.log("The sum of "+num+" and "+num2+" is: "+sum);

// const fs = require('fs');
// fs.writeFileSync('output.txt', 'Hello, this is a sample text written to a file using Node.js!');
// console.log('File has been written successfully.');


const os = require('os');
console.log('Operating System Information:');
console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('CPU Cores:', os.cpus().length);
console.log('Total Memory:', os.totalmem());
console.log('Free Memory:', os.freemem());
console.log('Uptime (in seconds):', os.uptime());

