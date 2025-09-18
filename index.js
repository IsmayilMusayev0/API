const API_URL = "https://fakestoreapi.com";
const pro = document.querySelector("#pro")
const loading = document.querySelector("#loading");




async function fetchPost() {
    const response = await fetch(`${API_URL}/products`);
    let data = await response.json()
    if (data) {
        hideLoader()


        show(data)
    }

}

function hideLoader() {
    document.body.style.overflowY = ("auto")
    loading.style.display = "none";
}


function show(mehsullar) {
    mehsullar.map((mehsul) => {
        pro.innerHTML += `
       <div class="product">
       <img style="width:100%;height:200px;object-fit:contain" src=${mehsul.image} alt="">
       <h5>${mehsul.title}</h5>
       <p>${mehsul.description}</p>
       </div>
       
        `;
    })
}


fetchPost()