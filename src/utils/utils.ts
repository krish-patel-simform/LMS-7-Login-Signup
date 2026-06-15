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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { confirmPassword, acceptTerms, ...rest } = data;

  const newUser: StoredUser = {
    id,
    ...rest,
  };

  localStorage.setItem("users", JSON.stringify([...storedUsers, newUser]));
  //   setActiveUser(id);
}

export function fetchUser(email: string) {
  const storedUsers: StoredUser[] = JSON.parse(
    localStorage.getItem("users") || "[]",
  );

  return storedUsers.find((user) => user.email === email);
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
