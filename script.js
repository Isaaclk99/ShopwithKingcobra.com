// Shared Global Functions

// Save Users if not exist
if(!localStorage.getItem("users")){
  localStorage.setItem("users", JSON.stringify([
    {username:"admin", password:"admin123", role:"admin"}
  ]));
}

// Sign Up
function signup(e){
  e.preventDefault();
  const username=document.getElementById("username").value;
  const password=document.getElementById("password").value;
  const role=document.getElementById("role").value;

  let users=JSON.parse(localStorage.getItem("users"))||[];
  if(users.find(u=>u.username===username)){
    alert("User already exists!");
    return;
  }
  users.push({username,password,role});
  localStorage.setItem("users",JSON.stringify(users));
  alert("Account created! Please sign in.");
  window.location.href="signin.html";
}

// Sign In
function signin(e){
  e.preventDefault();
  const username=document.getElementById("username").value;
  const password=document.getElementById("password").value;

  let users=JSON.parse(localStorage.getItem("users"))||[];
  const user=users.find(u=>u.username===username && u.password===password);
  if(!user){ alert("Invalid login!"); return; }

  localStorage.setItem("loggedInUser",JSON.stringify(user));

  if(user.role==="admin") window.location.href="admin.html";
  else if(user.role==="vendor") window.location.href="vendor.html";
  else window.location.href="index.html";
}

// Logout
function logout(){
  localStorage.removeItem("loggedInUser");
  window.location.href="signin.html";
}
