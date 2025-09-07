import  { useState } from 'react';

const UserProfileForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    interests: '',
    hobbies: '',
    preferredThemes: '',
  });

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    console.log('User Profile:', formData);
    alert('Profile submitted successfully!');
    // Optionally send to API or localStorage
  };

  return (
    <div className="form-container">
      <h2>Create Your Profile</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Profession</label>
        <input
          type="text"
          name="profession"
          value={formData.profession}
          onChange={handleChange}
          required
        />

        <label>Interests (comma separated)</label>
        <textarea
          name="interests"
          value={formData.interests}
          onChange={handleChange}
        />

        <label>Hobbies (comma separated)</label>
        <textarea
          name="hobbies"
          value={formData.hobbies}
          onChange={handleChange}
        />

        <label>Preferred Content Themes</label>
        <input
          type="text"
          name="preferredThemes"
          value={formData.preferredThemes}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default UserProfileForm;
