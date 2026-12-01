import mysql from 'mysql';

//Crear conexión
const conexion = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nebridealista'
});


export default conexion;