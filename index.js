const express = require('express');
const app = express();
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 8008

// 1: allow to run in all side
app.use(cors());
// 2: convert json string into json perse
app.use(express.json());

// 3: connect server site with mongdb

const uri = `mongodb+srv://basic-curd:56KlPv4e9yuuINgh@cluster0.xzzznes.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


// function
const run = async () =>{
    try {


    // get 4: get json data from mongodb (// Get the database and collection on which to run the operation)
    const db = client.db("basicCurd");
    const usersCollection = db.collection("users");

    // get 5: api function for get data from mongodb

    app.get('/users', async(req, res) =>{
        const cursor = usersCollection.find(); // get all data
        const allValues = await cursor.toArray();
        res.send(allValues);
    })

    // get 6: Create a route for get data from id specifically

    app.get('/users/:id', async(req, res) =>{
        const id = req.params.id;
            //6.1: get data specifically by id not all data
        const query = {_id: new ObjectId(id)}  

        const user = await usersCollection.findOne(query);
        console.log(user)
        res.send(user)
    })

    // post new data 8: Post route for new data

    app.post('/users', async(req, res) =>{
        const newUser = req.body
        const result = await usersCollection.insertOne(newUser); 
        res.send(result)
    })

    // update data 9: Update route 

    app.patch('/users/:id', async(req, res) =>{
        
        const id = req.params.id;
        const filter = {
            _id: new ObjectId(id)
        }

        // get data from body
        const modifiedUser = req.body

        const updateDocument = {
            $set: {
            name: modifiedUser.name,
            email: modifiedUser.email,
            role: modifiedUser.role
            },

        };
        const result = await usersCollection.updateOne(filter, updateDocument);

        res.send(result)


    })

    // delete 7: route for delete data from database
    app.delete('/users/:id', async(req, res) =>{
        const id = req.params.id;
        const deleteResult = {_id: new ObjectId(id)}
        const result = await usersCollection.deleteOne(deleteResult);
        res.send(result);
    })

    // Connect the client to the server (optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    const result = await client.db('admin').command({ ping: 1 });
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!'
    );
    return result;
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}

run().catch(console.dir);




app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`server running port ${port}`)
})