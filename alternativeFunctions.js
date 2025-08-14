
function contructorPage(titulo,urlImg,lenguajes,descripcion){
    const main=document.createElement("main");
    const title=document.createElement("h4");
    const imageShow=document.createElement("img");
    const information=document.createElement("div");
    const languages=document.createElement("p");
    const buttonToWatch=document.createElement("button");
    buttonToWatch.textContent="Where watching";
    const page=document.querySelector("body");
    try{
        title.textContent=titulo;

        imageShow.src=urlImg;
        imageShow.alt=`${titulo}_img`;

        languages.textContent=`Language(s): ${lenguajes}`;

        information.appendChild(title);
        information.appendChild(languages);
        information.innerHTML+=descripcion;
        information.appendChild(buttonToWatch);

        main.appendChild(imageShow);
        main.appendChild(information);
        page.appendChild(main);

        const namePage=document.querySelector("title");
        namePage.textContent=titulo;
    }
    catch{
        console.error("Error al crear la página");
    }       
    return page
}

async function cargar(urlAPI){
    localStorage.removeItem("apiURL");
    try{
        const show= await axios.get(urlAPI);
        const data=show.data;
        contructorPage(data.name,data.image.original,data.language,data.summary);
        const watch=document.querySelector("button");
        watch.addEventListener("click",()=>{
            window.open(data.network.officialSite);
        })

    }
    catch{
        console.warn("Error en la obtención de datos API");
    }
}

document.addEventListener("DOMContentLoaded",()=>{
    const urlAPI=localStorage.getItem("apiURL");    
    cargar(urlAPI);

})

