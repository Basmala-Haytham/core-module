//Part2: Simple CRUD Operations Using HTTP


//1)Create an API that adds a new user to your users stored in a JSON file 


const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/user') {
        let body = ''
        req.on('data', chunk => {
            body += chunk
        })

        req.on('end', () => {
            const newUser = JSON.parse(body)
            const users = JSON.parse(fs.readFileSync('./data.json', 'utf8'))
            const emailExists = users.some(user => user.email === newUser.email)

            if (emailExists) {
                res.end(JSON.stringify({ message: 'Email already exists.' }))
                return
            }

            users.push({
                //I used Date.now() to generate user IDs, so it creates large numbers. That's why I didn't use ID = 1 as the example given in the question.
                id: Date.now(),
                name: newUser.name,
                age: newUser.age,
                email: newUser.email
            })

            fs.writeFileSync('./data.json', JSON.stringify(users, null, 2))
            res.end(JSON.stringify({ message: 'User added successfully.' }))
        })
    }
    //2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrievedfrom the URL
    else if (req.method === 'PATCH' && req.url.startsWith('/user/')) {
        let body = ''
        req.on('data', chunk => body += chunk)
        req.on('end', () => {
            const id = Number(req.url.split('/')[2])
            const data = JSON.parse(body)
            const users = JSON.parse(fs.readFileSync('./data.json', 'utf8'))
            const user = users.find(user => user.id === id)

            if (!user) {
                res.end(JSON.stringify({ message: 'User ID not found' }))
                return
            }

            Object.assign(user, data)
            fs.writeFileSync('./data.json', JSON.stringify(users, null, 2))
            res.end(JSON.stringify({ message: 'User updated successfully.' }))
        })
    }
    //3)Create an API that deletes a User by ID. The user id should be retrieved from the URL
    else if (req.method === 'DELETE' && req.url.startsWith('/user/')) {
        const id = Number(req.url.split('/')[2])
        const users = JSON.parse(fs.readFileSync('./data.json', 'utf8'))
        const index = users.findIndex(user => user.id === id)

        if (index === -1) {
            res.end(JSON.stringify({ message: 'User ID not found' }))
            return
        }

        users.splice(index, 1)
        fs.writeFileSync('./data.json', JSON.stringify(users, null, 2))
        res.end(JSON.stringify({ message: 'User deleted successfully' }))
    }
    //4)Create an API that gets all users from the JSON file.
    else if (req.method === 'GET' && req.url === '/users') {
        const users = JSON.parse(fs.readFileSync('./data.json', 'utf8'))
        res.end(JSON.stringify(users))
    }
    //5)Create an API that gets User by ID
    else if (req.method === 'GET' && req.url.startsWith('/user/')) {
        const id = Number(req.url.split('/')[2])
        const users = JSON.parse(fs.readFileSync('./data.json', 'utf8'))
        const user = users.find(user => user.id === id)

        res.end(JSON.stringify(user || { message: 'User not found' }))
    }

})

server.listen(3000, () => {
    console.log('Server is running')
})




