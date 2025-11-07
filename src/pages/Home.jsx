export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-gradient-to-r from-lightBlue to-lightGreen text-darkBlue">
      <div className="max-w-lg">
        <h1 className="text-5xl font-bold mb-4">Your Smart Health Partner</h1>
        <p className="text-lg mb-6">
          SehatSathi AI helps you analyze symptoms, get diet advice, and connect
          with certified doctors — all in one place.
        </p>
        <button className="px-6 py-3 bg-darkBlue text-beige rounded-full hover:bg-darkGreen transition">
          Get Started
        </button>
      </div>

      <img
        src="https://cdn-icons-png.flaticon.com/512/2966/2966483.png"
        alt="healthcare"
        className="w-80 mt-8 md:mt-0"
      />
    </section>
  );
}
