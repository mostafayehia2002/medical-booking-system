const Avatar = ({ image = "", name }) => {
  const avatarUrl = `https://ui-avatars.com/api/?name=${name}&background=random&color=fff&length=1&size=56&bold=true`;

  return (
    <img
      src={image || avatarUrl}
      className="doctor-avatar"
      alt={`صورة ${name}`}
      width="56"
      height="56"
      loading="lazy"
      decoding="async"
    />
  );
};

export default Avatar;
