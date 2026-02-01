import Navbar from "./_components/navbar";

export default function Home() {
  return (
    <div>
      <main>
        <section className="min-w-screen min-h-screen rounded-b-[60px]  bg-[url('/images/hero-bg.jpg')]">
          <Navbar />
        </section>
      </main>
    </div>
  );
}
