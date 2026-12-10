const mongoose = require('mongoose')

if (process.argv.length < 3) {
    console.log("give password as argument")
    process.exit(1) 
}

const password = process.argv[2]

const url = `mongodb+srv://gouthamkrishnapattattil_db_user:${password}@cluster0.18dwtmc.mongodb.net/phonebookApp`

mongoose.set('strictQuery', false)

const phonebookSchema = new mongoose.Schema({
    name: String,
    number: String
})

const Person = mongoose.model('Person', phonebookSchema)

mongoose.connect(url, {family: 4})
    .then(() => {
        if (process.argv.length === 3) {
            console.log("phonebook:")

            Person.find({}).then(persons => {
                persons.forEach(person => {
                    console.log(person.name, person.number)            
                })

                mongoose.connection.close()
            })
        }
        else if (process.argv.length === 5) {
            const name = process.argv[3]
            const number = process.argv[4]
        
            const person = new Person({
                name: name,
                number: number,
            })
        
            person.save().then(result => {
                console.log(`added ${name} number ${number} to phonebook`)
                mongoose.connection.close()
            })
        }
        else {
            mongoose.connection.close()
        }
    })
    .catch(error => {
        console.log(error)
        mongoose.connection.close()        
    })
