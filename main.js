const form = document.getElementById('postForm');
    const message = document.getElementById('message');
    const resDiv = document.getElementById('res');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const userId = document.getElementById('userId').value;
      const title = document.getElementById('title').value;
      const body = document.getElementById('body').value;

      const postData = {
        userId,
        title,
        body
      };

      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(postData)
        });

        const data = await res.json();

        message.textContent = 'Пост добавлен!';
        form.reset();

        resDiv.innerHTML = `
          <strong>ID:</strong> ${data.id} <br>
          <strong>Title:</strong> ${data.title} <br>
          <strong>Body:</strong> ${data.body}
        `;
      } catch (error) {
        message.textContent = 'Произошла ошибка!';
        resDiv.textContent = '';
        console.error(error);
      }
    });