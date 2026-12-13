import signupImg from "../assets/images/signup.webp";
import SignupItem from "../components/signup/SignupItem";
const Signup = () => {
  const items = [
    { title: "Thousands of titles" },
    { title: "Your watchlist" },
    { title: "TV calendar" },
    { title: "Picks for you" },
    { title: "Track every watch" },
    { title: "Cast & Crew Information" },
  ];
  return (
    <main className="flex h-screen">
      <section
        className="flex-3 place-content-center place-items-center bg-cover"
        style={{ backgroundImage: `url(${signupImg})` }}
      >
        <div className="grid w-3/4 grid-cols-3 gap-3">
          {items.map((item) => (
            <SignupItem title={item.title} />
          ))}
        </div>
      </section>
      <section className="bg-background flex-2">
        <form action=""></form>
      </section>
    </main>
  );
};

export default Signup;
