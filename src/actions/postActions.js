import { FETCH_POSTS, NEW_POST } from "./types";

export function fetchPosts() {
  return function (dispatch) {
    console.log("Fetch POST Action called");

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((posts) => dispatch({ type: FETCH_POSTS, payload: posts }));
  };
}

export const createPost = (newPost) => (dispatch) => {
  console.log("Create POST Action called");
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(newPost),
  })
    .then((results) => results.json())
    .then((post) => dispatch({ type: NEW_POST, payload: post }));
};
