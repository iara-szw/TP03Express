import express from "express"; // npm i express
import cors from "cors"; // npm i cors
import Alumno from "./models/alumno.js";
import { sumar, restar, multiplicar, dividir } from "./modules/matematica.js";
import { OMDBSearchByPage, OMDBSearchComplete, OMDBGetByImdbID } from "./modules/omdb-wrapper.js";
const app = express();
const port = 3000; // http://localhost:3000
// === Middlewares ===
app.use(cors()); // Habilita CORS (permite llamadas cross-origin)
app.use(express.json()); // Parsea bodies en formato JSON
app.use(express.urlencoded({ extended: true })); // Parsea bodies en formato URL-encoded

function getQueryParam(query, key) {
  if (!query || typeof query !== 'object') return undefined;
  if (Object.prototype.hasOwnProperty.call(query, key)) return query[key];
  const found = Object.keys(query).find(k => k.toLowerCase() === key.toLowerCase());
  return found ? query[found] : undefined;
}
// === Endpoints ===
app.get('/', (req, res) => {
 res.status(200).send('¡Ya estoy respondiendo!');
});
app.get('/saludar', (req, res) => {
 res.send('Hello World!');
});
// === Arranca el servidor ===


app.get('/saludar/:nombre', (req, res) => {
 const nombre = req.params.nombre;
 res.status(200).send(`Hola ${nombre}`);
});


app.get('/validarfecha/:ano/:mes/:dia', (req, res) => {
 const ano = req.params.ano;
const mes = req.params.mes;
 const dia = req.params.dia;
const fechaStr = `${ano}-${mes}-${dia}`;
const timestamp = Date.parse(fechaStr);
if (isNaN(timestamp)) {
 return res.status(400).send('Fecha inválida');
}else{
return res.status(200).send('Fecha válida');

}
});

//Matematica
app.get('/matematica/sumar', (req, res) => {
 const n1 = parseInt(req.query.n1);
 const n2 = parseInt(req.query.n2);
 if((isNaN(n1) || isNaN(n2))){

return res.status(400).send('Error, tienen que ser números validos');
}
res.status(200).send(String(sumar(n1, n2)))});

app.get('/matematica/restar', (req, res) => {
 const n1 = parseInt(req.query.n1);
 const n2 = parseInt(req.query.n2);

 if (isNaN(n1) || isNaN(n2)) {
return res.status(400).send('Error, tienen que ser números validos');
 }

 res.status(200).send(String(restar(n1, n2)));
});

app.get('/matematica/multiplicar', (req, res) => {
 const n1 = parseInt(req.query.n1);
 const n2 = parseInt(req.query.n2);

 if (isNaN(n1) || isNaN(n2)) {
return res.status(400).send('Error, tienen que ser números validos');
 }
 
 res.status(200).send(String(multiplicar(n1, n2)));
});

app.get('/matematica/dividir', (req, res) => {
 const n1 = parseInt(req.query.n1);
 const n2 = parseInt(req.query.n2);

 if (isNaN(n1) || isNaN(n2)) {
return res.status(400).send('Error, tienen que ser números validos');
 }
 if(dividir(n1, n2)==="No se puede dividir por cero"){
  return res.status(400).send(String(dividir(n1, n2)));
 }
 res.status(200).send(String(dividir(n1, n2)));
});

//Omdb

app.get("/omdb/searchbypage", async (req, res) => {
    const search = getQueryParam(req.query, 'search');
    const p = getQueryParam(req.query, 'p') || 1;
    const data = await OMDBSearchByPage(search, p);
    if(data === "error" || data.respuesta === "error"){
      return res.status(500).send(data);
    }
    res.status(200).send(data);

});

app.get("/omdb/searchcomplete", async (req, res) => {
    const search = getQueryParam(req.query, 'search');
    const data = await OMDBSearchComplete(search);
    if(data === "error" || data.respuesta === "error"){
      return res.status(500).send(data);
    }
    res.status(200).send(data);

});

app.get("/omdb/getbyomdbid", async (req, res) => {
    const imdbID = getQueryParam(req.query, 'imdbID');
    const data = await OMDBGetByImdbID(imdbID);
    if(data === "error" || data.respuesta === "error"){
      return res.status(500).send(data);
    }
    res.status(200).send(data);

});

//alumnos
const alumnosArray = [];
alumnosArray.push(new Alumno("Esteban Dido",   "22888444", 20));
alumnosArray.push(new Alumno("Matias Queroso", "28946255", 51));
alumnosArray.push(new Alumno("Elba Calao",     "32623391", 18));

app.get("/alumnos", (req, res) => {
  res.status(200).send(alumnosArray);
});

app.get("/alumnos/:dni", (req, res) => {
  const dni = req.params.dni;
  const alumno = alumnosArray.find(a => a.dni === dni);

  if (!alumno) {
    return res.status(404).send("Alumno no encontrado");
  }

  res.status(200).send(alumno);
});

app.post("/alumnos", (req, res) => {
  const { username, dni, edad } = req.body || {};
  let encontrado=false;
  if (!username || !dni || edad === undefined || !edad) {
    return res.status(400).send("Datos incompletos");
  }
  if( encontrado = alumnosArray.find(a => a.dni === dni)){
    return res.status(400).send("Alumno con ese DNI ya existe");
  }

  const nuevoAlumno = new Alumno(username, dni, edad);
  alumnosArray.push(nuevoAlumno);

  res.status(201).send("Alumno creado");
});

app.delete("/alumnos", (req, res) => {
  const { dni } = req.body;
 const index = alumnosArray.findIndex(a => a.dni === dni);

 if (index < 0) {
    return res.status(404).send("Alumno no encontrado");
  }

  alumnosArray.splice(index, 1);
  res.status(200).send("Alumno eliminado");
});

app.listen(port, () => {
 console.log(`Listening on http://localhost:${port}`);
});