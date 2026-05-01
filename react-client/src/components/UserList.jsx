import UserItem from "./UserItem";

const UserList = ({ users, onDelete }) => {
  return users.map((user, index) => (
    <UserItem
      key={user.id}
      user={user}
      index={index}
      onDelete={onDelete}
    />
  ));
};

export default UserList;