import { FETCH_POSTS, NEW_POST } from "../actions/types";

const initialState = {
  items: [],
  item: {},
};

export default function postReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_POSTS:
      console.log("Post Reducer Called");
      return {
        ...state,
        items: action.payload,
      };
    case NEW_POST:
      console.log("New Post Reducer Called");
      return {
        ...state,
        item: action.payload,
      };
    default:
      return state;
  }
}
