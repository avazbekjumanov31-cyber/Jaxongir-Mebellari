
import React from 'react'
import {
  FaCalendarDays,
  FaCouch,
  FaTruckFast
} from "react-icons/fa6";

function Bizhaqimizda() {
  return (
    <section className='min-h-screen bg-[#FFF1E5] px-5 py-16 md:px-10'>

      {/* Sarlavha */}
      <div className='text-center max-w-4xl mx-auto'>
        <h3 className='text-orange-800 font-bold tracking-widest text-lg'>
          BIZ HAQIMIZDA
        </h3>

        <h1 className='text-5xl md:text-7xl font-extrabold text-[#4A2112] mt-4'>
          Jaxongir Mebel
        </h1>

        <p className='text-[#4A2112] text-lg md:text-xl leading-9 mt-5'>
          Jaxongir Mebel — uyingiz uchun zamonaviy, sifatli va qulay
          mebellar. Biz mijozlarimizga chiroyli dizayn, mustahkam
          mahsulotlar va ishonchli xizmat taklif qilamiz!
        </p>
      </div>

      {/* Kartochkalar */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-7 mt-16'>

        <div className='bg-white rounded-[30px] shadow-lg p-10 text-center hover:-translate-y-2 transition duration-300'>
          <FaCalendarDays className='text-4xl text-orange-700 mx-auto' />

          <h2 className='text-xl md:text-2xl font-bold text-[#4A2112] mt-7'>
            Tashkil topgan sana
          </h2>

          <p className='text-lg md:text-xl text-[#4A2112] mt-4'>
            5-iyun, 2025-yil
          </p>
        </div>

        <div className='bg-white rounded-[30px] shadow-lg p-10 text-center hover:-translate-y-2 transition duration-300'>
          <FaCouch className='text-4xl text-orange-700 mx-auto' />

          <h2 className='text-xl md:text-2xl font-bold text-[#4A2112] mt-7'>
            Sifatli mebellar
          </h2>

          <p className='text-lg md:text-xl text-[#4A2112] mt-4'>
            Zamonaviy va mustahkam mebellar
          </p>
        </div>

        <div className='bg-white rounded-[30px] shadow-lg p-10 text-center hover:-translate-y-2 transition duration-300'>
          <FaTruckFast className='text-4xl text-orange-700 mx-auto' />

          <h2 className='text-xl md:text-2xl font-bold text-[#4A2112] mt-7'>
            Buyurtma asosida
          </h2>

          <p className='text-lg md:text-xl text-[#4A2112] mt-4'>
            Siz xohlagan dizaynda mebellar
          </p>
        </div>

      </div>
    </section>
  )
}

export default Bizhaqimizda
