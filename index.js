const httpRequest = new XMLHttpRequest();
httpRequest.open('GET', '/posts/index.json', true);
httpRequest.send();

httpRequest.onloadend = (_) => {
  if (httpRequest.status !== 200) {
    console.error(`plog: Failed to load index.json`);
    return;
  }

  const index = JSON.parse(httpRequest.responseText);

  if (index.pageTitle) {
    document.title = index.pageTitle;
    document.getElementById("title").innerText = index.pageTitle;
  } else {
    console.warn("plog: No page title found in index.json");
  }

  if (index.posts) {
    const postsContainer = document.getElementById('posts-container');
    index.posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    index.posts.forEach(post => {
      const postElement = document.createElement('div');

      const titleElement = document.createElement('h2');
      titleElement.textContent = post.title;
      postElement.appendChild(titleElement);

      const dateElement = document.createElement('p');
      dateElement.textContent = post.date;
      postElement.appendChild(dateElement);

      postsContainer.appendChild(postElement);

      loadPost(post.file, (content) => {
        const contentElement = document.createElement('div');
        contentElement.innerText = content;
        postElement.appendChild(contentElement);
      });
    });
  } else {
    console.warn("plog: No posts found in index.json");
  }
}

function loadPost(fileName, postContentCallback) {
  const httpRequest = new XMLHttpRequest();
  httpRequest.open('GET', `/${fileName}`, true);
  httpRequest.send();

  httpRequest.onloadend = (_) => {
    if (httpRequest.status === 200) {
      postContentCallback(httpRequest.responseText);
    } else {
      console.error(`plog: Failed to load post ${fileName}`);
    }
  }
}