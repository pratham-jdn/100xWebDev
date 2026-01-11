// import {Client} from 'pg';

// const pgClient = new Client("postgresql://postgres:mysecretpassword@localhost:5432/postgres")

// // const pgClient = new Client({
// //     user: 'postgres',
// //     host: 'localhost',
// //     database: 'postgres',
// //     password: 'mysecretpassword',
// //     port: 5432,
// //     ssl: true
// // })

// async function main() {
//     await pgClient.connect();
//     const res = await pgClient.query("INSERT INTO users (username, email, password) VALUES ('username_here', 'user@example.com', 'user_password');");

//     //const res = await pgClient.query(query, values);
//     console.log(res.rows);
// }

// main()




import express from 'express';
import { Client } from 'pg';

const app = express();
app.use(express.json());

const pgClient = new Client("postgresql://postgres:mysecretpassword@localhost:5432/postgres")

pgClient.connect();

// app.post("/signup", async (req,res) => {
//     const username = req.body.username;
//     const password = req.body.password;
//     const email = req.body.email;
//     try {
//         //this is prone to sql injection attacks

//         //const insertQuery = `INSERT INTO users (username, email, password) VALUES ('${username}', '${email}', '${password}');`

//         //use parameterized queries to prevent sql injection attacks

//         const insertQuery = {
//             text: 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3)',
//             values: [username, email, password],
//         };

//         const response = await pgClient.query(insertQuery);

//         res.json({message: "User signed up successfully"})
//     } catch (error) {
//         res.json({error: "Error signing up user"})
//     }
// })

app.listen(3000)





//for relationships between tables, we use foreign keys
//eg: user_id in address table references id in users table

app.post("/signup", async (req, res) => {
    const { username, password, email, city, country, street, pincode } = req.body;
    
    // here problem could occur if user insertion is successful but address insertion fails
    // to avoid this we can use transactions
    
    // try {
    //     const insertUserQuery = {
    //         text: 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id',
    //         values: [username, email, password],
    //     };

    //     const userResponse = await pgClient.query(insertUserQuery);
    //     const userId = userResponse.rows[0].id;

    //     const insertAddressQuery = {
    //         text: 'INSERT INTO address (user_id, city, country, street, pincode) VALUES ($1, $2, $3, $4, $5)',
    //         values: [userId, city, country, street, pincode],
    //     }; 
    //     const addressResponse = await pgClient.query(insertAddressQuery);

    //     res.json({ message: "User and address signed up successfully" });
    // } catch (error) {
    //     res.json({ error: "Error signing up user" });
    // }


    //using transactions
    try {

        const insertUserQuery = {
            text: 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id',
            values: [username, email, password],
        };
        const insertAddressQuery = 'INSERT INTO address (user_id, city, country, street, pincode) VALUES ($1, $2, $3, $4, $5)'
        

        await pgClient.query('BEGIN');

        const userResponse = await pgClient.query(insertUserQuery);

        const userId = userResponse.rows[0].id;

        const addressResponse = await pgClient.query(insertAddressQuery, [userId, city, country, street, pincode]);

        await pgClient.query('COMMIT');

        res.json({ message: "User and address signed up successfully" });
    } catch (error) {
        await pgClient.query('ROLLBACK');
        console.error("Transaction failed:", error);
        res.status(500).json({ message: "Transaction failed" });
    }
})



//fetching user along with address without joins ---> bad practice

async function getUserWithAddress(userId: number) {
    try {
        const userQuery = {
            text: 'SELECT * FROM users WHERE id = $1',
            values: [userId],
        };
        const userResponse = await pgClient.query(userQuery);
        const user = userResponse.rows[0];

        const addressQuery = {
            text: 'SELECT * FROM address WHERE user_id = $1',
            values: [userId],
        };
        const addressResponse = await pgClient.query(addressQuery);
        const address = addressResponse.rows;

        return { user, address };
    } catch (error) {
        console.error("Error fetching user with address:", error);
        throw error;
    }
}

//fetching user along with address using joins ---> good practice

async function getUserWithAddressJoin(userId: number) {
    try {
        const joinQuery = {
            text: `SELECT u.id as user_id, u.username, u.email, a.id as address_id, a.city, a.country, a.street, a.pincode
                   FROM users u
                   LEFT JOIN address a ON u.id = a.user_id
                   WHERE u.id = $1`,
            values: [userId],
        };

        const response = await pgClient.query(joinQuery);
        return response.rows;
    } catch (error) {
        console.error("Error fetching user with address using join:", error);
        throw error;
    }
}



// types of joins:

// Types of Joins

// 1. INNER JOIN
// Returns rows when there is at least one match in both tables. If there is no match, the rows are not returned. It's the most common type of join.
// Use Case: Find All Users With Their Addresses. If a user hasn’t filled their address, that user shouldn’t be returned
// SELECT users.username, addresses.city, addresses.country, addresses.street, addresses.pincode
// FROM users
// INNER JOIN addresses ON users.id = addresses.user_id;

// 2. LEFT JOIN
// Returns all rows from the left table, and the matched rows from the right table.
// Use case - To list all users from your database along with their address information (if they've provided it), you'd use a LEFT JOIN. Users without an address will still appear in your query result, but the address fields will be NULL for them.
// SELECT users.username, addresses.city, addresses.country, addresses.street, addresses.pincode
// FROM users
// LEFT JOIN addresses ON users.id = addresses.user_id;

// 3. RIGHT JOIN
// Returns all rows from the right table, and the matched rows from the left table.
// Use case - Given the structure of the database, a RIGHT JOIN would be less common since the addresses table is unlikely to have entries not linked to a user due to the foreign key constraint. However, if you had a situation where you start with the addresses table and optionally include user information, this would be the theoretical use case.
// SELECT users.username, addresses.city, addresses.country, addresses.street, addresses.pincode
// FROM users
// RIGHT JOIN addresses ON users.id = addresses.user_id;

// 4. FULL JOIN
// Returns rows when there is a match in one of the tables. It effectively combines the results of both LEFT JOIN and RIGHT JOIN.
// Use case - A FULL JOIN would combine all records from both users and addresses, showing the relationship where it exists. Given the constraints, this might not be as relevant because every address should be linked to a user, but if there were somehow orphaned records on either side, this query would reveal them.
// SELECT users.username, addresses.city, addresses.country, addresses.street, addresses.pincode
// FROM users
// FULL JOIN addresses ON users.id = addresses.user_id;