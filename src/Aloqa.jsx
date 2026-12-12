
import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaPhone,
  FaBagShopping,
  FaCamera,
  FaPaperPlane,
  FaArrowRight
} from "react-icons/fa6";

function Aloqa() {
  return (
    <>
      <div className='bg-orange-100 font-bold py-10 min-h-screen'>

        {/* ADMIN KARTASI */}
        <div className='bg-white rounded-3xl shadow-lg p-7 max-w-3xl mx-auto mb-12 border border-orange-200'>

          <div className='flex items-center gap-3 mb-4'>
            <div className='bg-orange-100 p-4 rounded-2xl'>
              <span className='text-3xl'>🔐</span>
            </div>

            <h2 className='text-2xl font-bold text-[#4A2112]'>
              Admin panel
            </h2>
          </div>

          <h3 className='text-xl font-bold text-[#4A2112] mb-2'>
            Karta qo‘shish
          </h3>

          <p className='text-[#65402E] mb-5'>
            Bu yerdan faqat Admin foydalana oladi.
          </p>

          <Link
            to='/admin'
            className='inline-block bg-[#542817] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#713921] transition'
          >
            Admin panelga kirish →
          </Link>

        </div>

        {/* BIZ BILAN BOG'LANING */}
        <h1 className='bg-orange-300 w-fit mx-auto px-7 md:px-9 rounded-2xl h-10 flex items-center justify-center text-2xl md:text-3xl'>
          Biz bilan
        </h1>

        <h1 className='text-orange-900 text-4xl md:text-6xl text-center mt-3'>
          Bog'laning
        </h1>

        <h1 className='text-orange-900 text-base md:text-2xl text-center mt-2 px-3'>
          Savollaringiz bormi? Biz bilan bog'laning
        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 px-4 md:px-10 mt-10 md:mt-12'>

          {/* BOSHLIG */}
          <div className='bg-[#FFFCF7] border border-orange-200 rounded-[30px] p-5 md:p-6 flex flex-col items-center text-center'>
            <div className='bg-amber-400 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center'>
              <FaPhone className='text-3xl md:text-4xl text-amber-950' />
            </div>

            <h2 className='text-lg md:text-xl text-stone-700 mt-5 tracking-wider'>
              BOSHLIQ
            </h2>

            <h3 className='text-xl md:text-2xl text-amber-950 mt-3'>
              +998 99-016-88-06
            </h3>

            <a
              href="tel:+998990168806"
              className='bg-amber-950 text-white rounded-full w-full py-3 md:py-4 mt-5 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base hover:bg-amber-900 transition'
            >
              <FaPhone />
              Qo‘ng‘iroq qilish
              <FaArrowRight />
            </a>
          </div>

          {/* HAYDOVCHI */}
          <div className='bg-[#FFFCF7] border border-orange-200 rounded-[30px] p-5 md:p-6 flex flex-col items-center text-center'>
            <div className='bg-amber-400 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center'>
              <FaBagShopping className='text-3xl md:text-4xl text-amber-950' />
            </div>

            <h2 className='text-lg md:text-xl text-stone-700 mt-5 tracking-wider'>
              HAYDOVCHI
            </h2>

            <h3 className='text-xl md:text-2xl text-amber-950 mt-3'>
              +998 77-769-94-96
            </h3>

            <a
              href="tel:+998777699496"
              className='bg-amber-950 text-white rounded-full w-full py-3 md:py-4 mt-5 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base hover:bg-amber-900 transition'
            >
              <FaBagShopping />
              Buyurtma berish
              <FaArrowRight />
            </a>
          </div>

          {/* INSTAGRAM */}
          <div className='bg-[#FFFCF7] border border-orange-200 rounded-[30px] p-5 md:p-6 flex flex-col items-center text-center'>
            <div className='bg-amber-400 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center'>
              <FaCamera className='text-3xl md:text-4xl text-amber-950' />
            </div>

            <h2 className='text-lg md:text-xl text-stone-700 mt-5 tracking-wider'>
              INSTAGRAM
            </h2>

            <h3 className='text-xl md:text-2xl text-amber-950 mt-3'>
              Jaxongir mebellari
            </h3>

            <div className='bg-amber-950 text-white rounded-full w-full py-3 md:py-4 mt-5 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base'>
              <FaCamera />
              Obuna bo‘lish
              <FaArrowRight />
            </div>
          </div>

          {/* TELEGRAM */}
          <div className='bg-[#FFFCF7] border border-orange-200 rounded-[30px] p-5 md:p-6 flex flex-col items-center text-center'>
            <div className='bg-amber-400 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center'>
              <FaPaperPlane className='text-3xl md:text-4xl text-amber-950' />
            </div>

            <h2 className='text-lg md:text-xl text-stone-700 mt-5 tracking-wider'>
              TELEGRAM
            </h2>

            <h3 className='text-xl md:text-2xl text-amber-950 mt-3'>
              Jaxongir mebellari
            </h3>

            <a
              href="https://t.me/Jahongir_8806"
              target="_blank"
              rel="noopener noreferrer"
              className='bg-amber-950 text-white rounded-full w-full py-3 md:py-4 mt-5 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base hover:bg-amber-900 transition'
            >
              <FaPaperPlane />
              Bog‘lanish
              <FaArrowRight />
            </a>
          </div>

        </div>
      </div>
    </>
  )
}

export default Aloqa
