const UserItem = ({ user, index, onDelete }) => {
  return (
    <div>
      {index + 1}. {user.name}
      <button onClick={() => onDelete(user.id)}>Delete</button>
    </div>
  );
};

export default UserItem;