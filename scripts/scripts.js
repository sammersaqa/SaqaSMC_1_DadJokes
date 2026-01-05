document.getElementById('getJoke').addEventListener('click', () => {
  fetch('https://icanhazdadjoke.com/', {
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => response.json())
  .then(data => {
    document.getElementById('jokeDisplay').textContent = data.joke;
  })
  .catch(error => {
    document.getElementById('jokeDisplay').textContent = 'Error fetching joke.';
    console.error(error);
  });
});