import About from "../Components/About";
import CoreValues from "../Components/CoreValues";
import Footer from "../Components/Footer";
import Heroes from "../Components/Heroes";
import Navbar from "../Components/Navbar";
import News from "../Components/News";
import Statistic from "../Components/Statistic";
import Top10OPD from "../Components/Top10";





function Home() {
  return (
    <>
      <Navbar />
      <Heroes />
      <Top10OPD />
      <About />
      <CoreValues />
      <News />
      <Statistic />
    <Footer />

    </>
  );
}

export default Home;
