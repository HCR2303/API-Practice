
// se crea una función para obtener los datos de 35 shows (cantidad presentada en página)

//OPCION CON FETCH
/*async function getApiShows() {
    const shows=[];
    let i=1;
    while (shows.length<35){
        try{
            const response = await fetch (`https://api.tvmaze.com/shows/${i}`);
            if (response.ok){
                const data =await response.json();
                shows.push(data);                
            }else {
                console.warn(`El show con ID ${i} no se encuentra disponible`);
            }            
        }  
        catch{
            console.error("Algo fallo en el bucle de obtención de datos");
        }
        i++;     
    }
    return shows;
}*/

//OPCION CON AXIOS
async function getApiShows() {
    const shows=[];
    let i=1;
    while (shows.length<35){
        try{
            const response=await axios.get(`https://api.tvmaze.com/shows/${i}`);
            shows.push(response.data);            
        }catch(error){
            console.warn(`El show ${i} no está disponible`);
        }
        i++;
    }
    return shows;
}
/*  CONCLUSIÓN -----> Se puede observar que con fetch se debe contar con un manejo manual
de la promesa e incluso se debe conseguir los datos en formato JSON manualmente cuando 
AXIOS maneja los errores y transforma los datos automáticamente*/

//creacion de una tarjeta para un show
async function createShow(urlImagen,titulo,rating,generos,ID){
    const div=document.createElement("div");
    div.classList.add("tarjetaShow")
    div.id=`https://api.tvmaze.com/shows/${ID}`
    const imagen=document.createElement("img");
    const title=document.createElement("h2");
    const scoreRating=document.createElement("p");
    scoreRating.classList.add("rating");
    const genres=document.createElement("p");
    genres.classList.add("generos");
    const page=document.querySelector("main");
    try{
        imagen.src=urlImagen;
        imagen.alt=`${titulo}_img`;
        title.textContent=titulo;
        scoreRating.textContent=rating;
        genres.textContent="Genero(s): " + generos.join(", ");
        div.appendChild(imagen);
        div.appendChild(title);
        div.appendChild(scoreRating);
        div.appendChild(genres);
        page.appendChild(div);        
    }
    catch{
        console.error("Se produjo un error con la creación de la tarjeta")
    }
    return page;
}

//Funciones interactivas
//Función que simula un hover
function hover(){
    const main=document.querySelector("main");
    main.addEventListener("mouseover",(evento)=>{
        if(evento.target){
            const elemento= evento.target.closest(".tarjetaShow");
            elemento.classList.add("mouse");            
        }
    })
    main.addEventListener("mouseout",(evento)=>{
        if(evento.target){
            const elemento= evento.target.closest(".tarjetaShow");
            elemento.classList.remove("mouse");
        }
    })
}

//Funcion para la creación de una hoja nueva


//Funcion de click en imagen
async function newPage(){  
    const main=document.querySelector("main");  
    main.addEventListener("click",(evento)=>{
        if(evento.target.closest("img")){
            const elemento= evento.target.closest("div");
            if (elemento.classList.contains("mouse")){
                localStorage.setItem("apiURL",elemento.id);
                window.open("alternativeIndex.html");                
            }            
        }
    })
}

document.addEventListener("DOMContentLoaded", async ()=>{
    try{
        const shows=await getApiShows();
        for(const show of shows) {
            createShow(show.image.medium,show.name,show.rating.average,show.genres,show.id);                     
        }
        newPage();
        hover();   
    }
    catch{
        console.log("Algo fallo en el EVENTO");
    };    
})
