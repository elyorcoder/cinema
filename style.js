const api = `https://www.omdbapi.com/?s=panda&apikey=c65fcde9`;
const div = document.querySelector(".cards");
const load = document.querySelector(".load");
const search = document.querySelector(".search");
const getM = async (muvie) => {
  const request = await axios.get(muvie);
  show(request.data);
  return request.data;
};
search.addEventListener("change", (e) => {
  const inputValue = search.value.trim();
  getM(`https://www.omdbapi.com/?s=${inputValue}&apikey=c65fcde9`);
});
try {
  getM(api);
} catch (error) {
  throw new Error(error);
}
function show(mov) {
  div.innerHTML = "";
  console.log(mov);
  const { Response, Search } = mov;
  if (Response === "True") {
    load.innerHTML =""
    console.log(Search);
    Search.map(({ Poster, Title, Year, imdbID }, index) => {
      div.innerHTML += `
        <div class="card">
            <img width="300" height = "450" src="${Poster}" alt="${Title}">
            <h2>${Title}</h2>
            <p>${Year}</p>
            <p>${imdbID}</p>
        </div>
        `;
    });
  } else {
    load.innerHTML =""

    div.innerHTML = "Kino topilmadi";
  }
}
