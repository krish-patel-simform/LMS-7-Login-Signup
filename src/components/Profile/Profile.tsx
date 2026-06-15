import { getActiveUser, getUserById, removeActiveUser } from "@/utils/utils";
import style from "./profile.module.css";
import { Navigate, useNavigate } from "react-router";
import icon from "../../assets/icon.png";
import { Button } from "../ui/button";

export default function Profile() {
  const navigate = useNavigate();
  const id = getActiveUser();

  if (!id) return <Navigate to={"/login"} />;

  const user = getUserById(id);

  const {
    firstName,
    lastName,
    email,
    DOB,
    state,
    city,
    contactNumber,
    gender,
    address,
  } = user;

  console.log(DOB);

  const date = new Date(DOB);

  function handleLogout() {
    removeActiveUser();
    navigate("/login", { replace: true });
  }

  return (
    <div className={`${style.profileContainer}`}>
      <section className={`${style.profileIconContainer}`}>
        <div className={`${style.profileIcon}`}>
          {/* icon */}
          <img src={icon} alt={firstName + lastName} />
          <p>
            {firstName.charAt(0).toUpperCase() +
              lastName.charAt(0).toUpperCase()}
          </p>
        </div>

        <div className={`${style.profileContentSection}`}>
          <p>Contact No:</p>
          <p>{contactNumber}</p>
        </div>
      </section>
      <section className={`${style.profileContent}`}>
        <div className={`${style.profileContentSection}`}>
          <p>Full Name</p>
          <p>{firstName + " " + lastName}</p>
        </div>

        <div className={`${style.profileContentSection}`}>
          <p>Email:</p>
          <p>{email}</p>
        </div>

        <div className={`${style.profileContentSection}`}>
          <p>Date of Birth</p>
          <p>
            {date.getDate() +
              "-" +
              Number(date.getMonth() + 1) +
              "-" +
              date.getFullYear()}
          </p>
        </div>

        <div className={`${style.profileContentSection}`}>
          <p>State</p>
          <p>{state}</p>
        </div>
        <div className={`${style.profileContentSection}`}>
          <p>City</p>
          <p>{city}</p>
        </div>
        <div className={`${style.profileContentSection}`}>
          <p>Address</p>
          <p>{address}</p>
        </div>
        <div className={`${style.profileContentSection}`}>
          <p>Gender</p>
          <p>{gender}</p>
        </div>
        <div>
          <Button
            variant="outline"
            className="cursor-pointer text-red-500 border-red-600 p-4 hover:text-red-600"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </section>
    </div>
  );
}
