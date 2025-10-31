import Image from "next/image";
import about1Img from "../../../public/lanche2.png"
import about2Img from "../../../public/about-2.png"
import { Check, MapPin } from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";

export function About() {
  return (
    <section className="bg-[#FFF8E1] py-16">
      <div className="container px-4 mx-auto ">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="relative"
          data-aos="fade-down-right"
          >
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
              <Image
                src={about1Img}
                alt="Foto do lanche"
                fill
                quality={100}
                className="object-cover hover:scale-110 duration-300"
                priority
              />
            </div>

            {/* <div className="absolute w-40 h-40 right-4 -bottom-8 border-4 overflow-hidden rounded-lg border-white">
              <Image
                src={about2Img}
                alt="Foto do gato"
                fill
                quality={100}
                priority
              />
            </div> */}
          </div>

          <div className="space-y-6 mt-10"
          data-aos="fade-down-left"
          >
            <h2 className="text-4xl font-bold">SOBRE</h2>

            <p>
             Na nossa hamburgueria, cada hambúrguer conta uma história — de sabor, de paixão e de ingredientes escolhidos a dedo. Nascemos da vontade de transformar uma simples refeição em uma experiência inesquecível. Aqui, o cheiro do pão artesanal quentinho, o som da chapa fervendo e o sorriso de quem dá a primeira mordida fazem parte do nosso dia a dia.

              Somos apaixonados por hambúrgueres. E mais ainda por criar momentos. Seja no almoço corrido, no jantar com os amigos ou naquele delivery que salva a noite, estamos prontos para entregar o melhor: carnes suculentas, combinações criativas e aquele toque especial que só quem ama o que faz consegue oferecer.

              Mais do que uma hamburgueria, somos um ponto de encontro. Um lugar onde o sabor é protagonista e cada cliente é parte da nossa história.</p>

            {/* <ul>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aberto desde 2010.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aqui a qualidade é o nosso foco.
              </li>
            </ul> */}

            <div className="flex gap-2">
              <a target='_blank'
                href={`https://wa.me/551699999999?text=Olá vim pelo site e gostaria de mais informações`}
                className="bg-[#D32F2F] text-white flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md"
              >
                <WhatsappLogoIcon className="w-5 h-5 text-white" />
                Contato via WhatsApp
              </a>

              <a href="#"
                className="flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md"
              >
                <MapPin className="w-5 h-5 text-black" />
                Rua X, Centro - Araraquara, SP
              </a>
             
            </div>
              <p className="text-sm mb-4">
                <b className="bg-[#FFEB3B] text-[#4E342E] px-2 py-1 rounded-md">Terça a Domingo das 15:00 às 23:00.</b>
                </p>
          </div>

        </div>

      </div>
    </section>
  )
}