
import React, { useEffect, useState } from 'react'
import MebelKarta from './components/shared/MebelKarta'
import { supabase } from './supabase'

function Mebelkatalogi() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        setError('Mahsulotlarni yuklashda xatolik yuz berdi.')
      } else {
        setProducts(data || [])
        setError('')
      }

      setLoading(false)
    }

    loadProducts()

    const channel = supabase
      .channel('products-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products'
        },
        () => loadProducts()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return (
    <section className='min-h-screen bg-[#FFF4E9] py-10 px-5'>

      <h1 className='text-3xl font-bold text-[#4A2112] mb-8 text-center'>
        Mebel katalogi
      </h1>

      {loading ? (
        <div className='text-center py-20 text-[#65402E]'>
          Mahsulotlar yuklanmoqda...
        </div>
      ) : error ? (
        <div className='text-center py-20 text-red-600'>
          {error}
        </div>
      ) : products.length === 0 ? (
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
          {products.map(product => (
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
