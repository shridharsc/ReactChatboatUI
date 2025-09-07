import { Component, type ChangeEvent } from 'react';
import { withNavigation } from './withNavigation';
import './createprofile.css';

interface ProfileState {
  username: string;
  profession: string;
  hobbies: string;
  interests: string;
  contentThemes: string;
}

interface ProfileProps {
  navigate: (path: string) => void;
}

class CreateProfile extends Component<ProfileProps, ProfileState> {
  constructor(props: ProfileProps) {
    super(props);
    this.state = {
      username: '',
      profession: '',
      hobbies: '',
      interests: '',
      contentThemes: '',
    };
  }

   async componentDidMount() {
    // Get user from localStorage
    const user = JSON.parse(localStorage.getItem('profile') || '{}');
    if (user && user.id) {
      try {
        const response = await fetch(`http://localhost:3001/api/profile/${user.id}`);
        if (response.ok) {
          const data = await response.json();
          // Bind the fetched data to state
          this.setState({
            username: data.username || '',
            profession: data.profession || '',
            hobbies: data.hobbies || '',
            interests: data.interests || '',
            contentThemes: data.content_themes || '',
          });
        }
      } catch (err) {
        // Optionally handle error
        console.error('Failed to fetch profile:', err);
      }
    }
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ [e.target.name]: e.target.value } as Pick<ProfileState, keyof ProfileState>);
  };

 handleSubmit = async () => {
  const user = JSON.parse(localStorage.getItem('profile') || '{}');
  const { username, profession, hobbies, interests, contentThemes } = this.state;

  // Build the payload with only the required fields
  const payload = {
    userId: user.id,
    username,
    profession,
    hobbies,
    interests,
    contentThemes
  };

  const response = await fetch('http://localhost:3001/api/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (response.ok) {
    
    this.props.navigate('/home/chartbot');
  } else {
    alert('Failed to save profile');
  }
}

  render() {
    const { username, profession, hobbies, interests, contentThemes } = this.state;

    return (
      <div className="profile-form-container">
        <h2>Update Your Profile</h2>
        <input
          name="username"
          value={username}
          placeholder="User Name"
          onChange={this.handleChange}
          className="profile-input"
        />
        <input
          name="profession"
          value={profession}
          placeholder="Profession"
          onChange={this.handleChange}
          className="profile-input"
        />
        <input
          name="hobbies"
          value={hobbies}
          placeholder="Hobbies"
          onChange={this.handleChange}
          className="profile-input"
        />
        <input
          name="interests"
          value={interests}
          placeholder="Interests"
          onChange={this.handleChange}
          className="profile-input"
        />
        <input
          name="contentThemes"
          value={contentThemes}
          placeholder="Preferred Content Themes"
          onChange={this.handleChange}
          className="profile-input"
        />
        <button onClick={this.handleSubmit} className="profile-btn">
          Save Profile
        </button>
      </div>
    );
  }
}

export default withNavigation(CreateProfile);
