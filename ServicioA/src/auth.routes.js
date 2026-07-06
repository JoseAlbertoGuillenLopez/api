// middleware en donde se crean las rutas
// Un middleware es una función que se ejecuta antes de llegar a la ruta final
// el next hace que se pasen de funcion en funcion antes de llegar a la final

//Express es un framework para Node.js que facilita crear servidores web y APIs.
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
//Sirve para identificar a un usuario después de que inicia sesión, si los datos de un login  son correctos, el servidor crea un token y en cada peticion se usa.
const pool = require('./db');

const router = express.Router(); //5
//organizador de rutas.


//req o rec body que envia el cliente
//res lo que envia el server



router.post('/registro',async(req, res, next)=>{
    try{
        const {nombre,email,password} = req.body; //se obtienen los datos de los requisitos del body
        if (!nombre || !email || !password){
            return res.status(400).json({error:'nombre, email y contraseña son obligatorios'})
        }
        const hash = await bcrypt.hash(password,10)
        const sql = 'insert into usuarios (nombre,email,password) values (?,?,?)';
        //los ? funcionan como posiciones de parametros para mayor seguridad y eficiencia
        const [resultado]=await pool.execute(sql,[nombre,email,hash])
        //arreglo desestructurado, solo una parte del arreglo es util, me da una repuesta con id y si salio bien o mal
        // [nombre,email,password] es un solo parametro
        res.status(201).json({id:resultado.insertId,nombre,email})
    }
    catch(err){
        // el err viene en formato json err{aus:dwdwdw,jxa:wdwdw,code:er_dup_ent}
        if(err.code === 'ER_DUP_ENTRY'){
            return res.status(409).json({error:'El email ya registrado'})
        }
        next(err);
    }
    
    // si hay un error fuera de lo que se maneja, pasa a la siguiente funcion que maneja errores
});



//crypt.hash() genera un hash diferente cada vez,
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
        return res.status(400).json({ error: 'email y password son obligatorios' });
        }
        const [filas] = await pool.execute(
        'SELECT id, nombre, email, password FROM usuarios WHERE email = ?', [email]);
        if (filas.length === 0) {
        return res.status(401).json({ error: 'Credenciales invalidas' });
        }
        const usuario = filas[0];
        const ok = await bcrypt.compare(password, usuario.password);
        if (!ok) return res.status(401).json({ error: 'Credenciales invalidas' });

        const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        process.env.JWT_SECRET,
        { expiresIn: '1h' });

        res.json({ token,
        usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email } });
        } 
    catch (err) 
    { 
        next(err); 
    }
});

module.exports = router; 


























// cuando ocurre un error en el try lo atarpa con el catch y lo guarda como parametro

/*en los res mando el estado y aparte puedo mandar el mensaje en formato json

console.log(respuesta.status); // 201
const datos = await respuesta.json();
console.log(datos.mensaje); // Usuario registrado

res.json(...) (servidor) → envía un objeto como JSON.
respuesta.json() (cliente) → recibe el JSON y lo convierte en un objeto de JavaScript.

¿La función ya terminó aquí? → Sí → usa return.
¿Todavía falta hacer más cosas? → No uses return todavía.


*/

