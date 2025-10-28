(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function () {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function () {
    //TODO Com2_1.1 - Pobrać wszystkie posty i wyświetlić je w formie listy HTML
    //TODO Com2_1.2 - Dodać tekst "Loading..." podczas ładowania
    answer.innerHTML = '<p>Loading…</p>'
    
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(posts => {
        console.log(posts)
        return new Promise(resolve => {
          setTimeout(() => resolve(posts), 500)
        })
      })
      .then(posts => {
        let html = '<h2>Lista postów:</h2><ul>'
        posts.forEach(post => {
          html += `<li><strong>Post ${post.id}: ${post.title}</strong><br>${post.body}</li>`
        })
        html += '</ul>'
        answer.innerHTML = html
      })
      .catch(error => {
        answer.innerHTML = `<p style="color: red;">Błąd: ${error.message}</p>`
      })
  })

  cw2.addEventListener("click", function () {
    //TODO Com2_1.3 - Pobrać pojedynczy post metodą GET i wyświetlić
    answer.innerHTML = '<p>Loading…</p>'
    
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => response.json())
      .then(post => {
        console.log(post)
        return new Promise(resolve => {
          setTimeout(() => resolve(post), 500)
        })
      })
      .then(post => {
        let html = '<h2>Pojedynczy post:</h2>'
        html += '<div style="border: 1px solid #ccc; padding: 15px; margin: 10px 0;">'
        html += `<h3>Post ${post.id}: ${post.title}</h3>`
        html += `<p><strong>User ID:</strong> ${post.userId}</p>`
        html += `<p>${post.body}</p>`
        html += '</div>'
        answer.innerHTML = html
      })
      .catch(error => {
        answer.innerHTML = `<p style="color: red;">Błąd: ${error.message}</p>`
      })
  })

  cw3.addEventListener("click", function () {
    //TODO
  })

})();
