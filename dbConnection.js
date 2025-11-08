import mysql from 'mysql2/promise';

const connectDB = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Dandriyal@123",
    database: "crud",
});

const db = async () => {
    await connectDB.connect().then(() => {
        console.log("db is connected");
    }).catch((err) => {
        console.log('db connection is faild')
    })

};

export { connectDB, db };
