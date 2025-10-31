"use client"

import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Hamburger } from 'lucide-react'
import { WhatsappLogoIcon } from '@phosphor-icons/react'
import { start } from 'repl'

const cardapio = [
  {
    title: "X-Salada",
    description: "Delicioso sanduíche com hambúrguer suculento, queijo derretido, alface fresca, tomate, maionese especial e pão macio. Perfeito para matar a fome a qualquer hora do dia.",
    price: "$30",
    icon: <Hamburger />,
    linkText: 'Olá, quero pedir um X-Salada.'
  },
  {
    title: "X-Bacon",
    description: "Irresistível sanduíche com hambúrguer, queijo, bacon crocante, alface, tomate e maionese especial, servido em pão macio. Uma explosão de sabores para os amantes de bacon.",
    price: "$38",
    icon: <Hamburger />,
    linkText: 'Olá, quero pedir um X-Bacon.'
  },
  {
    title: "X-Egg",
    description: "Saboroso sanduíche com hambúrguer, queijo, ovo frito, alface, tomate e maionese especial, servido em pão macio. Uma combinação perfeita para quem busca uma refeição completa e deliciosa.",
    
    price: "$35",
    icon: <Hamburger />,
    linkText: 'Olá, quero pedir um X-Egg.'
  },
  {
    title: "X-Tudo",
    description: "O sanduíche supremo que reúne tudo o que você ama: hambúrguer suculento, queijo derretido, bacon crocante, ovo frito, alface fresca, tomate e maionese especial, tudo isso em um pão macio. Uma explosão de sabores em cada mordida.",
    duration: "1h",
    price: "$40",
    icon: <Hamburger />,
    linkText: 'Olá, quero pedir um X-Tudo.'
  },
]

export function Cardapio() {

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 3 }
    }
  })

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-[#4E342E]  py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center">
          <h2 className="text-4xl text-[#FFF8E1] font-bold mb-12">Cardápio</h2>
        </div>

        <div className="relative">

          <div className='overflow-hidden' ref={emblaRef}>
            <div className='flex'>
              {cardapio.map((item, index) => (
                <div key={index} className='flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3'>
                  <article className='bg-[#FFF8E1] text-black rounded-2xl p-6 space-y-4 h-full flex flex-col'>
                    <div className='flex-1 flex items-start justify-between'>

                      <div className='flex gap-3'>
                        <span className='text-3xl'>{item.icon}</span>
                        <div>
                          <h3 className='font-bold text-xl my-1'>{item.title}</h3>
                          <p className='text-sm select-none'>
                            {item.description}
                          </p>
                        </div>
                      </div>



                    </div>

                    <div className='border-t border-neutral-700 pt-4 flex items-center justify-between'>
                      {/* <div className='flex items-center gap-2 text-sm'>
                        <Clock className='w-4 h-4' />
                        <span className=''>{item.duration}</span>
                      </div> */}

                      <a target='_blank'
                        href={`https://wa.me/551699999999?text= ${item.linkText}`}
                        className='flex items-center justify-center gap-2 text-[#D32F2F] font-bold lg:hover:bg-[#D32F2F] lg:hover:text-gray-50 px-4 py-1 rounded-md duration-300 '
                      >
                        <WhatsappLogoIcon className='w-5 h-5' />
                        Fazer pedido - {item.price}
                      </a>
                    </div>

                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            className='bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute left-3 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10'
            onClick={scrollPrev}
          >
            <ChevronLeft
              className='w-6 h-6 ' />
          </button>

          <button
            className='bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute -right-6 -translate-y-1/2 -translate-x-1/2 top-1/2 z-10'
            onClick={scrollNext}
          >
            <ChevronRight
              className='w-6 h-6 ' />
          </button>

        </div>

      </div>
    </section>
  )
}