fetch("https://newsapi.org/v2/everything?q=transport&apiKey=demo")

.then(res=>res.json())

.then(data=>{

let news=document.getElementById("news")

data.articles.slice(0,5).forEach(a=>{

news.innerHTML+=`

<div class="news-card">

<h3>${a.title}</h3>

<p>${a.description}</p>

</div>

`

})

})