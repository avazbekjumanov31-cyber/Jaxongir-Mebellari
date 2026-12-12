
import React, { useState } from 'react'

// Ruxsat berilgan telefon raqamlari
const allowedNumbers = [
  "+998932982785",
  "+998990168806",
  "+998777699496"
]

function Admin() {

  // Kirish holatini saqlash
  const [phone, setPhone] = useState('')

  const [isAllowed, setIsAllowed] = useState(
    localStorage.getItem('adminAllowed') === 'true'
  )

  // Mahsulot ma'lumotlari
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [images, setImages] = useState([])

  // Saqlangan mahsulotlar
  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('products') || '[]')
  })

  const [editingId, setEditingId] = useState(null)

  // Telefonni tekshirish
  const checkPhone = () => {

    if (allowedNumbers.includes(phone.trim())) {

      localStorage.setItem('adminAllowed', 'true')
      setIsAllowed(true)

    } else {

      alert("Sizga karta qo'shishga ruxsat yo'q!")

    }

  }

  // Rasmlarni tanlash
  const handleImages = (e) => {

    const files = Array.from(e.target.files)

    files.forEach((file) => {

      const reader = new FileReader()

      reader.onloadend = () => {
        setImages((prev) => [...prev, reader.result])
      }

      reader.readAsDataURL(file)

    })

    e.target.value = ''

  }

  // Mahsulotlarni saqlash
  const saveProducts = (updatedProducts) => {

    localStorage.setItem(
      'products',
      JSON.stringify(updatedProducts)
    )

    setProducts(updatedProducts)

    window.dispatchEvent(new Event('productsUpdated'))

  }

  // Formani tozalash
  const clearForm = () => {

    setName('')
    setPrice('')
    setDescription('')
    setImages([])
    setEditingId(null)

  }

  // Mahsulot qo'shish yoki o'zgartirish
  const addProduct = () => {

    if (!name.trim() || !price || Number(price) <= 0 || images.length === 0) {

      alert("Nom, narx va kamida bitta rasm kiritish shart!")
      return

    }

    if (editingId !== null) {

      const updatedProducts = products.map((product) =>

        product.id === editingId
          ? {
              ...product,
              name: name.trim(),
              price: Number(price),
              description,
              images
            }
          : product

      )

      saveProducts(updatedProducts)

      alert("Mahsulot muvaffaqiyatli o'zgartirildi!")

    } else {

      const newProduct = {
        id: Date.now(),
        name: name.trim(),
        price: Number(price),
        description,
        images
      }

      saveProducts([...products, newProduct])

      alert("Mahsulot muvaffaqiyatli qo'shildi!")

    }

    clearForm()

  }

  // Mahsulotni tahrirlash
  const editProduct = (product) => {

    setEditingId(product.id)
    setName(product.name)
    setPrice(String(product.price))
    setDescription(product.description || '')
    setImages(product.images || [])

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

  }

  // Mahsulotni o'chirish
  const deleteProduct = (id) => {

    const confirmDelete = window.confirm(
      "Haqiqatan ham bu mahsulotni o'chirmoqchimisiz?"
    )

    if (!confirmDelete) return

    const updatedProducts = products.filter(
      (product) => product.id !== id
    )

    saveProducts(updatedProducts)

    if (editingId === id) {
      clearForm()
    }

    alert("Mahsulot o'chirildi!")

  }

  return (

    <section className='min-h-screen bg-[#FFF4E9] p-5'>

      {!isAllowed ? (

        // KIRISH OYNASI
        <div className='max-w-md mx-auto bg-white rounded-3xl p-6 shadow-lg mt-10'>

          <h1 className='text-3xl font-bold text-[#4A2112] mb-3'>
            Admin panel
          </h1>

          <p className='text-[#65402E] mb-6'>
            Davom etish uchun telefon raqamingizni kiriting.
          </p>

          <input
            type='tel'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder='+998901234567'
            className='w-full border border-gray-300 p-4 rounded-xl mb-4 outline-none'
          />

          <button
            type='button'
            onClick={checkPhone}
            className='w-full bg-[#542817] text-white py-4 rounded-xl text-lg font-semibold'
          >
            Kirish
          </button>

        </div>

      ) : (

        <div className='max-w-3xl mx-auto'>

          {/* MAHSULOT FORMASI */}
          <div className='bg-white rounded-3xl p-6 shadow-lg mb-8'>

            <h1 className='text-3xl font-bold text-[#4A2112] mb-6'>
              {editingId !== null ? 'Mahsulotni o‘zgartirish' : 'Mahsulot qo‘shish'}
            </h1>

            <div className='space-y-5'>

              {/* RASMLAR */}
              <div>

                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel rasmlari
                </label>

                <input
                  type='file'
                  accept='image/*'
                  multiple
                  onChange={handleImages}
                  className='w-full border p-3 rounded-xl'
                />

              </div>

              {/* TANLANGAN RASMLAR */}
              <div className='grid grid-cols-3 gap-3'>

                {images.map((image, index) => (

                  <div key={index} className='relative'>

                    <img
                      src={image}
                      alt='Mebel'
                      className='w-full h-28 object-contain bg-gray-100 rounded-xl'
                    />

                    <button
                      type='button'
                      onClick={() =>
                        setImages((prev) =>
                          prev.filter((_, i) => i !== index)
                        )
                      }
                      className='absolute top-1 right-1 bg-red-600 text-white rounded-full w-7 h-7'
                    >
                      ×
                    </button>

                  </div>

                ))}

              </div>

              {/* NOMI */}
              <div>

                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel nomi
                </label>

                <input
                  type='text'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder='Masalan: Oshxona mebel'
                  className='w-full border p-3 rounded-xl'
                />

              </div>

              {/* NARXI */}
              <div>

                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Narxi (so‘m)
                </label>

                <input
                  type='number'
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder='2600000'
                  className='w-full border p-3 rounded-xl'
                />

              </div>

              {/* MA'LUMOT */}
              <div>

                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel haqida ma'lumot
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={"Turi: Laminat\nBo'yi: 210 sm\nMateriali: Laminat"}
                  rows={5}
                  className='w-full border p-3 rounded-xl'
                />

              </div>

              {/* SAQLASH */}
              <button
                type='button'
                onClick={addProduct}
                className='w-full bg-[#542817] text-white py-4 rounded-xl text-lg font-semibold'
              >
                {editingId !== null ? 'Saqlash' : '+ Mahsulot qo‘shish'}
              </button>

              {editingId !== null && (

                <button
                  type='button'
                  onClick={clearForm}
                  className='w-full bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold'
                >
                  Bekor qilish
                </button>

              )}

            </div>

          </div>

          {/* MAHSULOTLAR RO'YXATI */}
          <div className='bg-white rounded-3xl p-6 shadow-lg'>

            <h2 className='text-2xl font-bold text-[#4A2112] mb-5'>
              Mahsulotlar ro‘yxati ({products.length})
            </h2>

            {products.length === 0 ? (

              <p className='text-gray-500'>
                Hozircha mahsulot yo‘q.
              </p>

            ) : (

              <div className='space-y-4'>

                {products.map((product) => (

                  <div
                    key={product.id}
                    className='border rounded-2xl p-4 flex flex-col sm:flex-row gap-4'
                  >

                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className='w-full sm:w-28 h-28 object-contain bg-gray-100 rounded-xl'
                    />

                    <div className='flex-1'>

                      <h3 className='font-bold text-[#4A2112] text-lg'>
                        {product.name}
                      </h3>

                      <p className='text-orange-700 font-semibold'>
                        {Number(product.price).toLocaleString('uz-UZ')} so‘m
                      </p>

                      <div className='flex flex-wrap gap-2 mt-4'>

                        <button
                          type='button'
                          onClick={() => editProduct(product)}
                          className='bg-blue-600 text-white px-4 py-2 rounded-lg'
                        >
                          O‘zgartirish
                        </button>

                        <button
                          type='button'
                          onClick={() => deleteProduct(product.id)}
                          className='bg-red-600 text-white px-4 py-2 rounded-lg'
                        >
                          O‘chirish
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      )}

    </section>

  )

}

export default Admin
