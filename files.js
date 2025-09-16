const fs = require('fs');
//Read
fs.readFile('./blog1.txt', (err, data) => {
    if (err) { 
        console.log(err);
    }
    console.log(data.toString());
});

console.log('last line');

//Writing

fs.writeFile('./blog1.txt', 'Hello, World', () => {
    console.log('File was written');
});

fs.writeFile('./blog2.txt', 'Hello, again', () => {
    console.log('File was written');
});


//Direct
if (!fs.existsSync('./assests')) {
    fs.mkdir('./assests', (err) => {
        if (err) {
            console.log(err);
        }
        console.log('folder created');
    });
} else {
    fs.readdir('./assest', (err) => {
        if (err){
            console.log(err)
        }
        console.log('folder deleted');
    })
}
//deleting

if (fs.existsSync('./deleteme.txt')) {
    fs.unlink('./deleteme.txt', (err) => {
        if (err) {
            console.log(err)
        }
        console.log('file deleted');
    })
}