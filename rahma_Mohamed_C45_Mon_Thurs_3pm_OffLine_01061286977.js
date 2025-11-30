
// 1.
// Write a function that logs the current file path and directory. (0.5 Grade)
// Output Example: {File: “/home/user/project/index.js”, Dir: “/home/user/project”}

function log(){
console.log({File :__filename , Dir : __dirname});
}
log()
// 2.
// Write a function that takes a file path and returns its file name. (0.5 Grade)
// •
// Input Example: /user/files/report.pdf
// •
// Output Example: "report.pdf "
const path = require('node:path')

// Dynamic
function takeFilePath(filePath){
return path.basename(filePath)
}
console.log(takeFilePath('/user/files/report.pdf'));  // main.js



// 3.
// Write a function that builds a path from an object (0.5 Grade)
// •
// Input Example: { dir: "/folder", name: "app", ext: ".js"}  
// •
// Output Example: “/folder/app.js”   format 


function formatPath(obj){
    return path.format(obj)


}
console.log(formatPath({ dir: "/folder", name: "app", ext: ".js"} ))


// 4.
// Write a function that returns the file extension from a given file path. (0.5 Grade)
// •
// Input Example: /docs/readme.md"
// •
// Output Example: “.md”
function returnFileExtension(filePath){
    return path.extname(filePath)
}
console.log(returnFileExtension('/docs/readme.md'))  // .md

// 5.
// Write a function that parses a given path and returns its name and ext. (0.5 Grade)
// •
// Input Example: /home/app/main.js
// •
// Output Example: { Name: “main”, Ext: “.js” }

// func ---> parse path
// return name , ext
function returnFileNameAndExt(filePath){
        const parseFile = path.parse(filePath)
        return {Name :parseFile.name , Ext :parseFile.ext}//{ Name: 'main', Ext: '.js' }

}
console.log(returnFileNameAndExt(' /home/app/main.js'))
// 6.
// Write a function that checks whether a given path is absolute. (0.5 Grade)
// •
// Input Example: /home/user/file.txt
// •
// Output Example: true
function checkIsAbsolutePath(pathFile){
        return path.isAbsolute(pathFile)   // true
}
console.log(checkIsAbsolutePath('/home/user/file.txt'));

// 7.
// Write a function that joins multiple segments (0.5 Grade)
// •
// Input: "src", "components", "App.js"
// •
// Output Example: src/components/App.js

function join(...data){

    return path.join(...data)
}
console.log(join("src", "components", "App.js"));

// 8.
// Write a function that resolves a relative path to an absolute one. (0.5 Grade)
// •
// Input Example: ./index.js
// •
// Output Example: /home/user/project/src/index.js

function resolveRelativeToAbsolute(relativePath){
    return path.resolve(relativePath)

}
console.log(resolveRelativeToAbsolute('./index.js'));

// 9.
// Write a function that joins two paths. (0.5 Grade)
// •
// Input Example: /folder1, folder2/file.txt
// •
// Output Example: /folder1/folder2/file.txt

function joinTwoPaths(path1 , path2){
    return path.join(path1 , path2)

}
console.log(joinTwoPaths('/folder1', 'folder2/file.txt'));

// 10.
// Write a function that deletes a file asynchronously. (0.5 Grade)
// •
// Input Example: /path/to/file.txt
// •
// Output Example: The file.txt is deleted.

// delete ----> unlink
const fs = require('node:fs')
function deleteFileAsync(filePath){

    // check 
    if(fs.existsSync(filePath)){
        fs.unlink(filePath , (error)=>{
            if(error)
            console.log({error});
        else
            console.log(  `The ${path.basename(filePath)} is deleted`);
        })
    }
}
deleteFileAsync('/path/to/file.txt')



// 11.
// Write a function that creates a folder synchronously. (1 Grade)
// •
// Output Example: “Success”

// mkdirSync

function createFolderSync(pathFile){
    if(!fs.existsSync(pathFile)){
        fs.mkdirSync(pathFile, {recursive: true})
        return 'success'; //success
    }
}
console.log(createFolderSync('./folder'));  // create + 'success

// 12.
// Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
// •
// Output Example: Welcome event triggered!

// event modules

const {EventEmitter} = require('node:events');
const { lookupService, lookup } = require('node:dns/promises');
const event = new EventEmitter()

// "start"
// logs a welcome message.

event.on("start" , ()=>{
    console.log('Welcome event triggered!')
}
)
event.emit("start")
// 13.
// Emit a custom "login" event with a username parameter. (0.5 Grade)
// •
// Input Example: "Ahmed"
// •
// Output Example: “User logged in: Ahmed”

event.on("login" , (username)=>{
        console.log(`User logged in: ${username}`);
        
})
event.emit("login" ,"Ahmed" )

// 14.
// Read a file synchronously and log its contents. (1 Grade)
// •
// Input Example: "./notes.txt"
// •
// Output Example: the file content => “This is a note.”

// readSync 

// Fs.modules ....
// Blockinggggggggggggggggg.
try{
    const data =fs.readFileSync('./notes.txt' , {encoding:'utf8'})
    console.log('the file content => ', data );   //the file content =>  “This is a note.”
}catch(error){
    console.log({error});
}
// 15.
// Write asynchronously to a file. (1 Grade)
// •
// Input: path: "./async.txt", content: "Async save"


// writeFile 
fs.writeFile('./async.txt' ,'Async save' , {encoding:'utf-8' ,flag:'w'} , (error)=>{
    if (error) {
        console.log({error});   
    }
    console.log('Written Successfully !');

})

// 16.
// Check if a directory exists. (0.5 Grade)
// •
// Input Example: "./notes.txt"
// •
// Output Example: true

// existSync
console.log(fs.existsSync('./notes.txt'));   // true

// 17.
// Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// •
// Output Example: {Platform: “win32”, Arch: “x64”}


const OS = require('node:os')
// console.log(OS.arch());  //x64
// console.log(OS.cpus());
// console.log(OS.devNull);   //\\.\nul
// console.log(OS.endianness());  // LE
// console.log(OS.freemem());  //1071669248
// console.log(OS.getPriority);
// console.log(OS.homedir()); //C:\Users\DELL
// console.log(OS.hostname());   //DESKTOP-CB2K0M8
// console.log(OS.loadavg());  //[ 0, 0, 0 ]
// console.log(OS.constants);
// console.log(OS.machine());//x86_64
// console.log(OS.platform());  //win32
// console.log(OS.release());//10.0.22631
// console.log(OS.setPriority);
// console.log(OS.tmpdir());//C:\Users\DELL\AppData\Local\Temp
// console.log(OS.totalmem());//8307642368
// console.log(OS.type());//Windows_NT
// console.log(OS.uptime());//700918.437
// console.log(OS.userInfo());
// console.log(OS.version());//Windows 11 Pro
// console.log(OS.availableParallelism());//12
// console.log(OS.networkInterfaces());

function returnOSPlatformAndCPU(){

    return {platform :OS.platform() , Arch: OS.arch()}
}
console.log(returnOSPlatformAndCPU());//{ platform: 'win32', Arch : 'x64' }

