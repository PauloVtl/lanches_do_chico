import {WhatsappLogoIcon} from '@phosphor-icons/react/dist/ssr'
import lancheImage from "../../../public/lanche1.png"
import catImage from "../../../public/cat-hero.png"
import Image from 'next/image'

export function Hero() {
  return(
   <section className="bg-[#4E342E] text-white relative overflow-hidden flex items-center">

    <div>
      <Image
      src={lancheImage}
      alt='Foto do lanche'
      fill
      sizes='100vw'
      priority
      className='object-cover opacity-60 '
      />
      <div className='absolute inset-0 bg-black opacity-20 md:hidden'></div>
    </div>

    <div className='container mx-auto pt-16 pb-16 md:pb-0 px-4 relative'>

      <article className='grid grid-cols-1 lg:grid-cols-2 gap-8 relative'>

        <div className='space-y-6'>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-10"
          data-aos="fade-right"
          >
            Lanches do Chico - cada mordida, uma experiência.
          </h1>
          <p className="lg:text-2xl"
          data-aos="fade-left"
          >
            Lanches, bebidas e açaí de alta qualidade, preparados com ingredientes frescos e saborosos para satisfazer seu paladar.
          </p>

          
            <a 
            data-aos="fade-up"
            data-aos-delay="500"
            target='_blank'
            href={`https://wa.me/551699999999?text=Olá vim pelo site e gostaria de mais informações`}
            className="bg-[#FFEB3B] text-[#4E342E] mb-10 px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-2"
            >
              <WhatsappLogoIcon className='w-5 h-5'/>
              Peça agora!
            </a>
          

          {/* <div className="mt-8">
            <p className="text-sm mb-4">
              <b className="bg-[#FFEB3B] text-[#4E342E] px-2 py-1 rounded-md">Terça a Domingo das 15:00 às 23:00.</b>
            </p>

            <div className='flex mt-4'>
              <div className='w-32 hidden lg:block'>
                <Image
                  src={catImage}
                  alt='Foto do gatinho'
                  quality={100}
                  className='object-fill'
                />
              </div>
            </div> 
          </div> */}

        </div>

        <div className='lg:hidden md:block h-full relative'>
          <Image
          src={lancheImage}
          alt='Foto do lanche'
          className='object-contain'
          fill
          sizes='(max-width/; 768px) 0vw, 50vw'
          quality={100}
          priority
          />
        </div>

      </article>

    </div>
   </section>
  )
}