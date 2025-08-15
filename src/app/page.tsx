import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Form from "./components/Form";

export default function Home() {
  return (
   <div>
      <Header/>
      <Hero/>
      <Products/>
      <About/>
      <Form/>
   </div>
  );
}
