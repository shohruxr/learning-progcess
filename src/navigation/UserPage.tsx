import { Link,useParams } from "react-router-dom";

function UserPage() {
    const { id } = useParams();
  return (
    <div>

    <div>
      <h1>User Page</h1>
      <p>This is the user page for user with ID: {id}</p>
    </div>
    <div>
        <Link to="/users" className="text-blue-500 hover:underline">
          Back to Users List
        </Link>
      </div>
    </div>
  );
}

export default UserPage;