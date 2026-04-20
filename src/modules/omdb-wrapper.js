

import axios from "axios";


const APIKEY = "1f7feef4"; 



const OMDBSearchByPage = async (titulo, page = 1) => {

  let returnObject = { }
try {
    const url = `http://www.omdbapi.com/?apikey=${APIKEY}&s=${titulo}&page=${page}`;
    
    const response = await axios.get(url);
    const data = response.data;
    returnObject=armarEnvelope(data);
  } catch (error) {
    console.log("Error en OMDBSearchByPage:", error.message);
    returnObject="error";

  }


  return returnObject;

};


const OMDBSearchComplete = async (searchText) => {
  let returnObject = armarEnvelope(null);
try {
    let page = 1;
    let hayMas = true;

    while (hayMas) {
      let parcial = await OMDBSearchByPage(searchText, page);

      if (!parcial.respuesta) break;
      if(page===1){
        returnObject=parcial;
      }else{
      returnObject.datos = returnObject.datos.concat(parcial.datos);
      }
      if (returnObject.datos.length >= returnObject.cantidadTotal) {
        hayMas = false;
      } else {
        page++;
      }
    }

  } catch (error) {
    console.log("Error en OMDBSearchComplete:", error.message);
    returnObject="error";
  }

  return returnObject;

};

const OMDBGetByImdbID = async (imdbID) => {

  let returnObject = {};


 try {
    const url = `http://www.omdbapi.com/?apikey=${APIKEY}&i=${imdbID}`;

    
    const response = await axios.get(url);
    const data = response.data;
    returnObject=armarEnvelope(data,true);  
  } catch (error) {
    console.log("Error en OMDBGetByImdbID:", error.message);
        returnObject="error";

  }

  return returnObject;

};

function armarEnvelope(data,individual=false) {
     let returnObject = {

      respuesta     : false,

      cantidadTotal : 0,
      datos:[]

    };
    if(individual){
      returnObject = {
      respuesta     : false,
      cantidadTotal : 0,
      datos:{}
      }
    }
  if(data!=null){

  if (data.Response === "True" && !individual) {
      returnObject.respuesta = true;
      returnObject.cantidadTotal = parseInt(data.totalResults);
      returnObject.datos = returnObject.datos.concat(data.Search);      
    }
  else{
    if(data.Response === "True"){
      returnObject.respuesta = true;
      const { Title, Year, imdbID, Type, Poster } = data;
      returnObject.datos = { Title, Year, imdbID, Type, Poster };
      returnObject.cantidadTotal = 1;
    }
  }
}
  return returnObject;
  }
export {OMDBSearchByPage, OMDBSearchComplete, OMDBGetByImdbID};