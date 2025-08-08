import React, { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  function handleClick() {
    setLiked(!liked);
  }

  return (
<div className="flex flex-col items-center justify-center">
  <div className="flex flex-col items-center justify-center p-6 w-72">
    <button
      onClick={handleClick}
      className={`transition-transform transform hover:scale-110 active:scale-95 p-4 rounded-full ${
        liked ? "bg-red-100" : "bg-gray-100"
      }`}
    >
      {liked ? (
        <span className="text-red-500 text-6xl animate-bounce">❤️</span>
      ) : (
        <span className="text-gray-500 text-6xl">👎</span>
      )}
    </button>

    <p
      className={`mt-3 text-lg font-semibold transition-colors ${
        liked ? "text-red-500" : "text-gray-600"
      }`}
    >
      {liked ? "You liked this!" : "You disliked this!"}
    </p>
  </div>
</div>

  );
}

export default LikeButton;
