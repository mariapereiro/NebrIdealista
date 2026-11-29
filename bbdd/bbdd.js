const mysql = require('mysql');

//Crear conexión
const conexion = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nebrIdealista'
})


//CREAR TABLAS

const usuario = "CREATE TABLE usuario ("+
  "id_usuario INT AUTO_INCREMENT PRIMARY KEY,"+
  "nombre VARCHAR(100) NOT NULL,"+
  "apellido1 VARCHAR(200) NOT NULL,"+
  "apellido2 VARCHAR(200) NOT NULL,"+
  "email VARCHAR(200) NOT NULL,"+
  "telefono VARCHAR(9),"+
  "edad TINYINT NOT NULL,"+
  "genero ENUM('masculino', 'femenino'),"+
  "presupuesto_max DECIMAL(10,2),"+
  "tipo_usuario ENUM('comprador', 'vendedor', 'administrador') NOT NULL,"+
  "activo BOOLEAN DEFAULT TRUE)";

conexion.getConnection(function(err, conex){
  conex.query(usuario, function(error){
    if(error) throw error;
    else{
      console.log("Tabla Usuarios creada con éxito");
    }
  })

  conex.release;
})


