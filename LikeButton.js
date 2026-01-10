function LikeButton() {
  const [liked, setLiked] = React.useState(false);

  return (
    <div>
      <button onClick={() => setLiked(!liked)}>
        {liked ? "Liked ✅" : "Like"}
      </button>

      {liked && <p>You liked this</p>}
    </div>
  );
}