## API Documentation

GET /posts  
Returns an array of all posts currently stored in memory.  
Responses: 200 OK

GET /posts/:id  
Returns a single post object matching the given ID.  
Responses: 200 OK, 404 Not Found

POST /posts  
Creates a new post and assigns it a unique ID.  
Request Body (JSON): {"title": "Post title", "content": "Post content"}  
Responses: 201 Created, 400 Bad Request

PUT /posts/:id  
Replaces both the title and content of an existing post.  
Request Body (JSON): {"title": "New title", "content": "New content"}  
Responses: 200 OK, 400 Bad Request, 404 Not Found

PATCH /posts/:id  
Partially updates the title and/or content of an existing post.  
Request Body (JSON): {"content": "Updated content"}  
Responses: 200 OK, 404 Not Found

DELETE /posts/:id  
Removes the post matching the given ID from memory.  
Responses: 200 OK, 404 Not Found

POST /posts/:id/comments  
Appends a new comment object to a specific post's comments array.  
Request Body (JSON): {"author": "Belal", "text": "Comment text"}  
Responses: 201 Created, 400 Bad Request, 404 Not Found
