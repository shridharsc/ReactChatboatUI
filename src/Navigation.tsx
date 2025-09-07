import { Component } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './navigation.css';

class Navigation extends Component {
  handleLogout = () => {
      // 1. Remove tokens and user info
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('profile');


    if (this.props.navigate) {
      this.props.navigate('/');
    } else {
      window.location.href = '/';
    }
  };

  render() {
    return (
      <div className="d-flex">
        {/* Sidebar */}
        <div className="sidebar bg-dark text-white p-3 d-flex flex-column">
          <div>
            <h4 className="mb-4">AI</h4>
            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link text-white" to="createProfile">Profile</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white" to="chartbot">Chatbot</Link>
              </li>
            </ul>
          </div>
          {/* Logout Button at Bottom */}
          <div className="mt-auto logout">
            <button className="btn btn-danger w-100" onClick={this.handleLogout}>
              Logout
            </button>
          </div>
        </div>

       
        <div className="flex-grow-1">
          <Outlet />
        </div>
      </div>
    );
  }
}

export default Navigation;
