import { Cairo } from "next/font/google";
const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const RegisterPage = () => {
  return (
    <div className={cairo.className}>
      <h1>Register Page</h1>
    <p> أهلا وسهلا بك في صفحة التسجيل</p>
    </div>
  );
};

export default RegisterPage;
