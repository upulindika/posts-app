import { Provider } from "react-redux";
import PostForm from "./components/PostForm";
import Posts from "./components/Posts";
import store from "./store";

function App() {
  return (
    <Provider store={store}>
      <PostForm />
      <hr />
      <Posts />
    </Provider>
  );
}

export default App;
