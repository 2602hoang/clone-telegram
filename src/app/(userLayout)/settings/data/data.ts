export interface MyInfo {
  id: string;
  avatar: string;
  username: string;
  firstName: string;
  lastName: string;
  bio?: string;
  dateOfBirth?: string;
  phone: string;
  email?: string;
  location?: string;
  isOnline?: boolean;
}

export const userInfo: MyInfo = {
  id: "1",
  avatar:
    "https://res.cloudinary.com/dzldyflpv/image/upload/v1739248249/gtpps8xkzlkxanjipakj.jpg",
  username: "johndoe",
  firstName: "John",
  lastName: "Doe",
  bio: "Software Engineer",
  dateOfBirth: "1990-01-01",
  phone: "123-456-7890",
  email: "",
  location: "Viet Nam",
  isOnline: true,
};
