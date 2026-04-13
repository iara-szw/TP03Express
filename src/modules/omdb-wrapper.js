

import axios from "axios";


const APIKEY = "1f7feef4"; 


const OMDBSearchByPage = async (titulo, page = 1) => {

  let returnObject = {

      respuesta     : false,

      cantidadTotal : 0,

      datos         : []

    };


try {
    const url = `http://www.omdbapi.com/?apikey=${APIKEY}&s=${titulo}&page=${page}`;
    
    const response = await axios.get(url);
    const data = response.data;

    if (data.Response === "True") {
      returnObject.respuesta = true;
      returnObject.cantidadTotal = parseInt(data.totalResults);
      returnObject.datos = data.Search;
    }

  } catch (error) {
    console.log("Error en OMDBSearchByPage:", error.message);
  }


  return returnObject;

};


const OMDBSearchWithYearType = async (titulo, y, type) => {

  let returnObject = {

      respuesta     : false,

      cantidadTotal : 0,

      datos         : []

    };


try {
 const url = `http://www.omdbapi.com/?apikey=${APIKEY}&s=${titulo}&y=${y}&type=${type}`;
    
    const response = await axios.get(url);
    const data = response.data;

    if (data.Response === "True") {
      returnObject.respuesta = true;
      returnObject.cantidadTotal = parseInt(data.totalResults);
      returnObject.datos = data.Search;
    }

  } catch (error) {
    console.log("Error en OMDBSearchWithYearType:", error.message);
  }

  return returnObject;

};


const OMDBGetByImdbID = async (imdbID) => {

  let returnObject = {

      respuesta     : false,

      cantidadTotal : 0,

      datos         : {}

    };


 try {
    const url = `http://www.omdbapi.com/?apikey=${APIKEY}&i=${imdbID}`;

    
    const response = await axios.get(url);
    const data = response.data;

    if (data.Response === "True") {
      returnObject.respuesta = true;
      returnObject.cantidadTotal = 1;
      returnObject.datos = data;
    }

  } catch (error) {
    console.log("Error en OMDBGetByImdbID:", error.message);
  }

  return returnObject;

};

export {OMDBSearchByPage, OMDBSearchWithYearType, OMDBGetByImdbID};