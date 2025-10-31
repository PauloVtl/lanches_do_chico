import { About } from "./_components/about";
import {Footer} from "./_components/footer";
import { Hero } from "./_components/hero";
import { Cardapio } from "./_components/cardapio";
import { Testimonials } from "./_components/testimonials";


export default function Home(){
  return(
    <main>
      <Hero/>
      <About/>
      <Cardapio/>
      <Testimonials/>
      <Footer/> 
    </main>
  )
}