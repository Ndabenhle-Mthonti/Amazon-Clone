/**
 * WRAPPER.JS – Pass-through layout helper
 * ---------------------------------------
 * Renders whatever you put inside it (props.children). Useful when you
 * want a single parent in JSX without adding extra DOM elements later.
 */

const Wrapper = (props) => {
  return props.children
}

export default Wrapper
