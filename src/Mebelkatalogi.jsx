
import React, { useState, useEffect } from 'react'
import MebelKarta from './components/shared/MebelKarta'

function Mebelkatalogi() {

  const [products, setProducts] = useState([])

  // Saqlangan mahsulotlarni olish
  useEffect(() => {

    const loadProducts = () => {

      const savedProducts = JSON.parse(
        localStorage.getItem('products') || '[]'
      )

      setProducts(savedProducts)

    }

    // Dastlab mahsulotlarni yuklash
    loadProducts()

    // Mahsulot qo'shilganda, o'zgartirilganda
    // yoki o'chirilganda katalogni yangilash
    window.addEventListener('productsUpdated', loadProducts)

    // Komponent yopilganda eventni tozalash
    return () => {
      window.removeEventListener('productsUpdated', loadProducts)
    }

  }, [])

  return (

    <section className='min-h-screen bg-[#FFF4E9] py-10 px-5'>

      <h1 className='text-3xl font-bold text-[#4A2112] mb-8'>
        Mebel katalogi
      </h1>

      {products.length === 0 ? (

        <div className='text-center py-20'>

          <h2 className='text-2xl font-bold text-[#4A2112]'>
            Hozircha mebellar mavjud emas
          </h2>

          <p className='text-[#65402E] mt-3'>
            Tez orada yangi mebellar qo‘shiladi.
          </p>

        </div>

      ) : (

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>

          {products.map((product) => (

            <MebelKarta
              key={product.id}
              product={product}
            />

          ))}

        </div>

      )}

    </section>

  )
}

export default Mebelkatalogi
