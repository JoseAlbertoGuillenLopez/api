// create pool (promise) admite varias conexiones simultaneas a la bd
const mysql=require('mysql2/promise');
// importa pormise para que use await y async
require('dotenv').config();
// carga las variables del .env

const pool=mysql.createPool({ 
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit:0 //no hay limite en la cola
});

module.exports=pool;
// no tiene {} porque es solo una cosa