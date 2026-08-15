export const MOCK_USERS = [
  {
    email: "admin@alkira.com",
    password: "Admin123!",
    role: "read-write",
    name: "John Admin",
  },
  {
    email: "viewer@alkira.com",
    password: "Viewer123!",
    role: "read-only",
    name: "Jane Viewer",
  },
];

export const MOCK_OTP = "123456";

//checks user login with database  
export function findUser(email,password) {
    return MOCK_USERS.find(function checkUser(u){
        //check if email and password match with the database
        return u.email.toLowerCase() === email.toLowerCase() && u.password === password;
    });

}