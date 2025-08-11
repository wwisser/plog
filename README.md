# plog

Plain and file based blogging web template without the sugar

### How to use:

Put your posts in `.txt` format into the `posts` directory using the format `YYYY-MM-DD-title.md`
and amend the `index.json` file to include the posts you want to show.
An example:

2025-11-08-my-first-post.txt

```text
My First Post

Hello world! This is my first blog post on my personal web page.
It's all just plain and simple text, no fancy sugar.
If you're a fan of simplicity, this template might be for you.

Over time, more bloated and overly complicated blogging systems have emerged.
I believe if you just want to put your thoughts into the web and share them, not much is needed:

- A simple text file for each post
- A JSON file to list the posts (mostly used internally to support simple file web servers)
- A basic HTML template to render the posts

Enjoy!
```

Then, in the `posts/index.json` file, you would add:

```json
{
  "pageTitle": "Wende's personal blog",
  "posts": [
    {
        "title": "My First Post",
        "date": "2025-11-08",
        "file": "posts/2025-11-08-my-first-post.txt"
    }
  ]
}
```

Make sure to upload this repository to your file based web server.
And you're ready!


TODOs:
- Paging
