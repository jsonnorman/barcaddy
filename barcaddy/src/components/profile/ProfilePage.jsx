export const ProfilePage = ({ currentUser }) => {
  return (
    <div className="profile-container">
      <h2>Profile</h2>

      <div className="profile-card">
        <p>
          <strong>Name:</strong> {currentUser.first_name} {currentUser.last_name}
        </p>
        <p>
          <strong>Email:</strong> {currentUser.email}
        </p>
        <p>
          <strong>Phone:</strong> {currentUser.phone || "None"}
        </p>
        <p>
          <strong>Role:</strong> {currentUser.role}
        </p>

        <p style={{ marginTop: "12px", fontStyle: "italic" }}>
          Profile editing is disabled.
        </p>
      </div>
    </div>
  );
};
