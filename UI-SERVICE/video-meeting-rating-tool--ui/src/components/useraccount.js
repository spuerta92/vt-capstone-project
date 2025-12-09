import '../css/useraccount.css';
import React, { useState, useEffect } from 'react';
import {USERSESSION, CHANGEUSER, NAVTOUSERACCOUNT, GETUSER} from '../helpers/constants';
import Cookies from 'universal-cookie';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const UserAccount = ({userSession}) => {
  const [userData, setUserData] = useState([]);
  const [editMode, setEditMode] = useState(false);  
  const cookies = new Cookies();
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [userId, setUserId] = useState(0);
  const [userPassword, setUserPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userClientKey, setUserClientKey] = useState("");
  const [userSecretKey, setUserSecretKey] = useState("");

  useEffect(() => {

    let user = userSession;
    console.log("userAcccount > user: " + JSON.stringify(user));
    if(user == null || user== undefined) {
        user = cookies.get(USERSESSION);
        console.log("upload > set user using cookie session: " + JSON.stringify(user));
        if(user != null || user != undefined){
            setUserId(user.userId);
        }
    }
    else {
        setUserId(user.userId);
    }
    fetch(GETUSER + `\\${user.userId}`, {
      method: "GET",
      headers: { 'content-type': 'application/json' },      
    })
    .then(res => {
        if(!res.ok) {
            throw Error("Could not retrieve data from resource");
        } 
        return res.json();
    })
    .then(data => {
        console.log(data);        
        setUserName(data.name)
        setUserEmail(data.email);
        setUserPassword(data.password);
        setUserClientKey(data.clientKey);
        setUserSecretKey(data.secretKey);
    })
    .catch(err => {
        console.log(err);
        toast.error("There was an error!", {
            duration: 3000,
            position: 'bottom-right'
        })
    })   
    
  }, []);  

  const updateUser = async () => {
    console.log("Initiating user name change!")    
    let user = cookies.get(USERSESSION);        
    
    try {
      fetch(CHANGEUSER + `\\${user.userId}`, {
        method: "PUT",
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token: btoa(userId+ ":" +userName + ":" + userPassword + ":" + userClientKey + ":" + userSecretKey)})
      })
      .then(res => {
          if(!res.ok) {
              throw Error("Could not retrieve data from resource");
          }
          return res.json();
      })
      .then(data => {
          console.log(data);
          if(data.message == "User info has been changed"){
            toast.success("User info has been updated" + data.payload.name, {
                duration: 5000,
                position: 'bottom-right'
            })
            setUserData(data.payload);
          }

          // navigate to the User Account
          setTimeout(() => { navigate(NAVTOUSERACCOUNT) }, 1000);
      })
      .catch(err => {
          console.log(err);
          toast.error("There was an error!", {
              duration: 3000,
              position: 'bottom-right'
          })
      })

    } catch (error) {
      console.error('Error during user name change:', error);
      console.log(error)
      setErrorMessage('An error occurred during signup.');
    }
  };

  const handleSaveChanges = () => {
    updateUser();    
    setEditMode(false);
  };

  let editButtonText = "Edit User Details"
  if(editMode) {
    editButtonText = "Cancel"
  }    

  return (
    <div className="useraccount-component">
      <h1>{userName}</h1>
      {editMode ?(
        <form>
          <div class="form-group">        
            <label className="form-input-label">
              Name:
              <input
                type="text"
                name="name"
                class="form-control"
                value = {userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </label>
          </div>
          <div class="form-group">        
            <label className="form-input-label">
              Password:
              <input
                type="password"
                name="password"
                class="form-control"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
              />
            </label>
          </div>
          <div class="form-group">
            <label className="form-input-label">
              Client Key:
              <input
                type="text"
                name="client key"
                class="form-control"
                value={userClientKey}
                onChange={(e) => setUserClientKey(e.target.value)}
              />
            </label>
          </div>
          <div class="form-group">
            <label className="form-input-label">
              Secret Key:
              <input
                type="text"
                name="secret key"
                class="form-control"
                value={userSecretKey}
                onChange={(e) => setUserSecretKey(e.target.value)}
              />
            </label>
          </div>        
        </form>
        ) : (
        <form>
          <div className="form-group">

            <div className="row">
              <label htmlFor="email" className="col-sm-2 col-form-label fw-bold">Email:</label>
              <div className="col-sm-12">
                <input type="text" readOnly className="form-control-plaintext" id="email" value={userEmail}/>
              </div>              
            </div>

            <div className="form-group row">
              <label htmlFor="password" className="col-sm-2 col-form-label fw-bold">Password:</label>
              <div className="col-sm-12">
                <input type="password" readOnly className="form-control-plaintext" id="password" value={userPassword}/>
              </div>              
            </div>

            <div className="form-group row">
              <label htmlFor="client-key" className="col-sm-2 col-form-label fw-bold">ClientKey:</label>
              <div className="col-sm-12">
                <input type="text" readOnly className="form-control-plaintext" id="client-key" value={userClientKey}/>
              </div>              
            </div>

            <div className="form-group row">
              <label htmlFor="secret-key" className="col-sm-2 col-form-label fw-bold">SecretKey:</label>
              <div className="col-sm-12">
                <input type="text" readOnly className="form-control-plaintext" id="secret-key" value={userSecretKey}/>
              </div>              
            </div>            
          </div>
        </form>
        )
      }
      <div>
        <button className="action-button" onClick={() => setEditMode(!editMode)}>{editButtonText}</button>
        {editMode && (
          <button className="action-button" type="button" onClick={handleSaveChanges}>
            Save Changes
          </button>
      )}
      </div>
      {editMode && (
        <>
          <div>Edit Mode</div>
        </>
      )}
    </div>
  );
};

export default UserAccount;
