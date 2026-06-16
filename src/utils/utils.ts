import type { SignupSchema } from "@/components/Signup/signupSchema";
export type StoredUser = Omit<
  SignupSchema,
  "confirmPassword" | "acceptTerms"
> & {
  id: string;
};

export function setActiveUser(id: string) {
  localStorage.setItem("activeUser", id);
}

export function storedNewUser(data: SignupSchema) {
  const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");

  const id = crypto.randomUUID();

  const newUser: StoredUser = {
    id,
    address: data.address,
    firstName: data.firstName,
    lastName: data.lastName,
    city: data.city,
    email: data.email,
    contactNumber: data.contactNumber,
    DOB: data.DOB,
    gender: data.gender,
    password: data.password,
    state: data.state,
    age: data.age,
  };

  localStorage.setItem("users", JSON.stringify([...storedUsers, newUser]));
  //   setActiveUser(id);
}

export function fetchUser(email: string, password: string) {
  const storedUsers: StoredUser[] = JSON.parse(
    localStorage.getItem("users") || "[]",
  );

  const user = storedUsers.find((user) => user.email === email);

  if (user && user.password === password) {
    return user;
  } else return undefined;
}

export function getActiveUser() {
  return localStorage.getItem("activeUser");
}

export function getUserById(id: string) {
  const storedUsers: StoredUser[] = JSON.parse(
    localStorage.getItem("users") || "[]",
  );
  const user = storedUsers.find((user) => user.id === id);

  if (!user) throw new Error("User Does not Exist");

  return user;
}

export function removeActiveUser() {
  localStorage.removeItem("activeUser");
}

export function CheckUserIsAuthenticated() {}
