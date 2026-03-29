import { Component } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { fetchPosts } from "../actions/postActions";
import CountResults from "./CountResults";

export class Posts extends Component {
  constructor(props) {
    super(props);
    this.props.fetchPosts();
  }

  render() {
    if (Object.keys(this.props.newPost).length != 0) {
      this.props.posts.unshift(this.props.newPost);
    }
    const postItems = this.props.posts.map((post) => (
      <div key={post.id}>
        <h3>{post.title}</h3>
        <p>{post.body}</p>
      </div>
    ));
    return (
      <div>
        <CountResults />
        <h1>Posts</h1>
        {postItems}
      </div>
    );
  }
}

Posts.propTypes = {
  fetchPosts: PropTypes.func.isRequired,
  posts: PropTypes.array.isRequired,
  newPost: PropTypes.object,
};

const mapStateToPops = (state) => ({
  posts: state.posts.items,
  newPost: state.posts.item,
});

export default connect(mapStateToPops, { fetchPosts })(Posts);
