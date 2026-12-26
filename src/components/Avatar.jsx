// ring: "new" (unseen story), "seen", or nothing
function Avatar({ src, size = 40, ring }) {
  const image = <img className="avatar" src={src} alt="" style={{ width: size, height: size }} />
  return ring ? <span className={`ring ${ring}`}>{image}</span> : image
}

export default Avatar
