const searchBtn = document.getElementById("searchBtn")
const searchInput = document.getElementById("searchInput")
const results = document.getElementById("results")

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim()
  if (query === "") return
  fetchShows(query)
})

function fetchShows(query) {
  results.innerHTML = ""
  fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
    .then(res => res.json())
    .then(data => displayShows(data))
}

function displayShows(shows) {
  shows.forEach(item => {
    const show = item.show
    const card = document.createElement("div")
    card.className = "card"

    const img = document.createElement("img")
    img.src = show.image ? show.image.medium : "https://via.placeholder.com/210x295"

    const content = document.createElement("div")
    content.className = "card-content"

    const title = document.createElement("h3")
    title.textContent = show.name

    const rating = document.createElement("p")
    rating.textContent = `⭐ Rating: ${show.rating.average || "N/A"}`

    content.appendChild(title)
    content.appendChild(rating)
    card.appendChild(img)
    card.appendChild(content)
    results.appendChild(card)
  })
}
