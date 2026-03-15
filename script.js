let input = document.querySelector("#input");
let btn = document.querySelector("button");
let select1=document.querySelector(".select1");
let select2=document.querySelector(".select2");
let box=document.querySelector(".box");
const getmovie = async () => {
  let movie = input.value;

  const URL = `https://imdb.iamidiotareyoutoo.com/search?q=${movie}`;
  try {
    let response = await fetch(URL);
    let data = await response.json();
    console.log(data);
select1.innerHTML=`<h2><b>Movie name-</b> ${data.description[0]["#TITLE"]} </h2>
                  <p><b>Year of releasing-</b> ${data.description[0]["#YEAR"]}</p>
                  <p><b>Actors-</b> ${data.description[0]["#ACTORS"]}</p>`

select2.innerHTML=`<img src="${data.description[0]["#IMG_POSTER"]}">`;
select2.classList.remove("hidden");
select1.classList.remove("hidden");
box.classList.remove("hidden");
select2.classList.add("select2", "box");


  } catch (error) {
    console.log(error);

  }
};

btn.addEventListener("click", getmovie);