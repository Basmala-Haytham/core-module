//Assignment2

// //Part1
// //1. Write a function that logs the current file path and directory.
// function displayPath(){
//     console.log(__filename , __dirname);  
// }
// displayPath();


// //2. Write a function that takes a file path and returns its file name.
// const path = require('path');
// function getFilePath(filePath){
//     return path.basename(filePath);
// }
// console.log(getFilePath('/user/files/report.pdf'));


// //3. Write a function that builds a path from an object
// const path = require('path');
// function pathFromObject(obj){
//     return path.format(obj)

// }
// console.log(pathFromObject({dir:"/folder", name:"app", ext:".js"}))


// //4. Write a function that returns the file extension from a given file path.
// const path = require('path');
// function returnedFileExtension(filePath){
//     return path.extname(filePath)
// }
// console.log(returnedFileExtension('/docs/readme.md'))


// //5. Write a function that parses a given path and returns its name and ext.
// const path = require('path');
// function getParsedPath(filePath){
//     const parsed = path.parse(filePath)
//     return {
//         Name: parsed.name,
//         Ext: parsed.ext
//     }

// }
//  console.log(getParsedPath('/home/app/main.js'))


// //6. Write a function that checks whether a given path is absolute.
// const path = require('path')
// function checkAbsolute(filePath){
//     return path.isAbsolute(filePath)
// }
// console.log(checkAbsolute('/home/user/file.txt'))


// //7. Write a function that joins multiple segments
// const path = require('path')
// function joinMultipleSegments(segment1, segment2, segment3){
//     return path.join(segment1, segment2, segment3)
// }
// console.log(joinMultipleSegments('src','components','App.js'))


// //8. Write a function that resolves a relative path to an absolute one.
// const path = require('path')
// function fromRelativeToAbsolute(relativePath){
//     return path.resolve(relativePath)
// }
// console.log(fromRelativeToAbsolute('./index.js'))


// //9. Write a function that joins two paths.
// const path = require ('path')
// function joinPaths(path1, path2){
//     return path.join(path1, path2)
// }
// console.log(joinPaths('/folder1', 'folder2/file.txt'))


// //10. Write a function that deletes a file asynchronously.
// const fs = require('node:fs')
// const path = require('path')
// function deleteFile(pathName){
//     const myPath = path.resolve(pathName)
//     fs.unlink(myPath,error =>{
//         if (error){
//             console.log(error.message);
//         } 
//         else {
//             console.log("The file.txt is deleted")
//         }
//     }
// )
// }
// deleteFile('D:\\assignments\\assignment2\\file.txt')


// //11. Write a function that creates a folder synchronously.
// const fs = require('node:fs')
// const path = require('path')
// function creatFolder(folderName){
//     try{
//         fs.mkdirSync(folderName , {recursive:true})
//         console.log("Success")
//     }catch(error){
//         console.log(error.message ?? error);
//     }
    
// }
// creatFolder('folder1')


// //12. Create an event emitter that listens for a "start" event and logs a welcome message.
// const {EventEmitter} = require ('events')
// const events = new EventEmitter()
// events.on('start' , () => {
//     console.log("Welcome event triggered!")
// })
// events.emit('start')


// //13. Emit a custom "login" event with a username parameter.
// const {EventEmitter} = require ('events')
// const events = new EventEmitter()
// events.on('login' ,(username)  => {
//     console.log(`User logged in: ${username}`)
// })
// events.emit('login', "Ahmed")


// //14. Read a file synchronously and log its contents.
// const fs = require ('node:fs')
// const path = require('path')
// const myPath = path.resolve('notes.txt')
// const notes = fs.readFileSync(myPath, {encoding:'Utf8'})
// console.log(notes)


// //15. Write asynchronously to a file.
// const fs = require('node:fs')
// const path = require('path')
// const myPath = path.resolve('async.txt')
// fs.writeFile(myPath, 'Async save', (error)=>{
//     if(error) console.log(error.message ?? error)
// })


// //16. Check if a directory exists. 
// const fs = require('node:fs')
// const path = require('path')
// console.log(fs.existsSync(path.resolve('notes.txt')))


// //17. Write a function that returns the OS platform and CPU architecture. 
// const os = require('node:os')
// function osPlatform(){
//         return {Platform:os.platform(), 
//               Arch:os.arch()
//     }
// }
// console.log(osPlatform())



// //18. Use a readable stream to read a file in chunks and log each chunk. 
// const fs = require('node:fs')
// const readableStream = fs.createReadStream('big.txt', {encoding: 'Utf8'})
// readableStream.on('data', chunk =>{
//     console.log(chunk)
// })



// //19. Use readable and writable streams to copy content from one file to another.
// const fs = require ('node:fs')
// const readableStream = fs.createReadStream('source.txt')
// const writeableStream = fs.createWriteStream('dest.txt')

// readableStream.pipe(writeableStream)
// writeableStream.on('finish',()=>{
//     console.log('File copied using streams')
// })


// //20. Create a pipeline that reads a file, compresses it, and writes it to another file.
// const fs = require('node:fs')
// const zlib = require('node:zlib')
// const readableStream = fs.createReadStream('./data.txt')
// const writableStream = fs.createWriteStream('./data.txt.gz')
// const gzip = zlib.createGzip()

// readableStream.pipe(gzip).pipe(writableStream)
// writableStream.on('finish', () => {
//     console.log('File compressed')
// })




