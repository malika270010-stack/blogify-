import React from "react";
import { Link } from "react-router-dom";
function Postcard({ post }) {
  return (
    <div>
      \<h2>{Postcard.title}</h2>
      <p>{Postcard.content}</p>
      <Link to={`/post/${Postcard.id}`}>read more</Link>
    </div>
  );
}

export default Postcard;
