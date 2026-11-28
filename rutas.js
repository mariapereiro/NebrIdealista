import express from 'express'
import helmet from 'helmet'
app.use(helmet())

//import json de bbdd

//puertos

app.listen(PORT, ()=>{
    console.log(`App running in port ${PORT}`);
});

const myLogger=(req,res,next) =>{
    console.log(`Logger: ${req.method} ${req.originalUrl}`)
    next();
};

app.use(myLogger);

app.use(express.static(PUBLICA));

//rutas


//inicio

app.get('/nebrIdealista',(req,res)=>{
    res.sent("Inicio de la página web")
});


//busqueda de multizona

app.get('/nebrIdealista/busqueda-multizona',(req,res)=>{
    res.sent("Ruta de busqueda en multizona")
})


//busqueda inmuebles

app.get('/nebrIdealista/alquiler-tipoInmueble',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble")
})

app.get('/nebrIdealista/alquiler-tipoInmueble/provincia',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble por provincia")
})

app.get('/nebrIdealista/alquiler-tipoInmueble/provincia/zona',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble por provincia y zona")
})

app.get('/nebrIdealista/alquiler-tipoInmueble/provincia/zona/:categoria',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble por provincia, zona y categoria")
})
//perfil

app.get('/nebrIdealista/perfil',(req,res)=>{
    res.sent("Ruta de perfil")
})

app.get('/nebrIdealista/perfil/megusta',(req,res)=>{
    res.sent("Ruta de perfil y sus me gustas")
})

app.post('/nebrIdealista/perfil/megusta',(req,res)=>{
    res.sent("Ruta de añadir un inmueble a tu perfil de me gustas")
})

app.put('/nebrIdealista/perfil',(req,res)=>{
    res.sent("Ruta de modificar perfil")
})

app.delete('/nebrIdealista/perfil/megusta/:idInmueble',(req,res)=>{
    res.sent("Ruta de perfil y sus me gustas")
})

//formulario

app.get('/nebrIdealista/perfil/formulario-companiero',(req,res)=>{
    res.sent("Ruta de formulario compañero")
})

app.get('/nebrIdealista/perfil/formulario-anunciante',(req,res)=>{
    res.sent("Ruta de formulario anunciante")
})

app.get('/nebrIdealista/perfil/formulario-buscador',(req,res)=>{
    res.sent("Ruta de formulario buscador")
})