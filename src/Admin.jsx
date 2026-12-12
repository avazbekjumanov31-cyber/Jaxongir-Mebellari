
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// Ruxsat berilgan telefon raqamlari
const allowedNumbers = [
  "+998932982785",
  "+998990168806",
  "+998777699496"
]

function Admin() {

  // Kirish holati
  const [phone, setPhone] = useState('')

  const [isAllowed, setIsAllowed] = useState(
    localStorage.getItem('adminAllowed') === 'true'
  )

  // Mahsulot ma'lumotlari
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [images, setImages] = useState([])
  const [isReadingImages, setIsReadingImages] = useState(false)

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

  // Rasmlarni tanlash — maksimal 5 ta
  const handleImages = async (e) => {

    const files = Array.from(e.target.files)

    if (files.length === 0) return

    const remaining = 5 - images.length

    if (remaining <= 0) {
      alert("Maksimum 5 ta rasm qo'shish mumkin!")
      e.target.value = ''
      return
    }

    // Faqat rasm fayllarini olish
    const imageFiles = files.filter((file) =>
      file.type.startsWith('image/')
    )

    if (imageFiles.length === 0) {
      alert("Iltimos, faqat rasm fayllarini tanlang!")
      e.target.value = ''
      return
    }

    if (imageFiles.length > remaining) {
      alert(`Faqat yana ${remaining} ta rasm qo'shishingiz mumkin!`)
    }

    const selectedFiles = imageFiles.slice(0, remaining)

    const readFile = (file) => {
      return new Promise((resolve, reject) => {

        const reader = new FileReader()

        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error("Rasm o'qilmadi"))

        reader.readAsDataURL(file)

      })
    }

    try {

      setIsReadingImages(true)

      const newImages = await Promise.all(
        selectedFiles.map((file) => readFile(file))
      )

      setImages((prev) => [...prev, ...newImages].slice(0, 5))

    } catch {

      alert("Rasm yuklashda xatolik yuz berdi!")

    } finally {

      setIsReadingImages(false)
      e.target.value = ''

    }

  }

  // Mahsulotlarni saqlash
  const saveProducts = (updatedProducts) => {

    try {

      localStorage.setItem(
        'products',
        JSON.stringify(updatedProducts)
      )

      setProducts(updatedProducts)

      window.dispatchEvent(new Event('productsUpdated'))

    } catch {

      alert("Xotira to'ldi! Rasmlarni kichraytirib qayta urinib ko'ring.")

    }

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

    if (
      !name.trim() ||
      !price ||
      Number(price) <= 0 ||
      images.length === 0
    ) {

      alert("Nom, narx va kamida bitta rasm kiritish shart!")
      return

    }

    if (images.length > 5) {
      alert("Maksimum 5 ta rasm qo'shish mumkin!")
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
    setImages((product.images || []).slice(0, 5))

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

    <section className='min-h-screen bg-[#FFF4E9] p-3 sm:p-5'>

      {!isAllowed ? (

        // KIRISH OYNASI
        <div className='w-full max-w-md mx-auto bg-white rounded-3xl p-4 sm:p-6 shadow-lg mt-5 sm:mt-10'>

          <Link
            to='/'
            className='inline-flex items-center justify-center w-full sm:w-fit bg-orange-100 text-[#4A2112] px-5 py-3 rounded-xl font-semibold mb-6 hover:bg-orange-200 transition'
          >
            ← Ortga qaytish
          </Link>

          <h1 className='text-2xl sm:text-3xl font-bold text-[#4A2112] mb-3'>
            Admin panel
          </h1>

          <p className='text-sm sm:text-base text-[#65402E] mb-6'>
            Davom etish uchun telefon raqamingizni kiriting.
          </p>

          <input
            type='tel'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder='+998901234567'
            className='w-full border border-gray-300 p-3 sm:p-4 rounded-xl mb-4 outline-none focus:border-orange-800'
          />

          <button
            type='button'
            onClick={checkPhone}
            className='w-full bg-[#542817] text-white py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-[#713921] transition'
          >
            Kirish
          </button>

        </div>

      ) : (

        <div className='w-full max-w-3xl mx-auto'>

          {/* MAHSULOT FORMASI */}
          <div className='w-full bg-white rounded-3xl p-4 sm:p-7 shadow-lg mb-8'>

            {/* ORTGA QAYTISH */}
            <Link
              to='/'
              className='inline-flex items-center justify-center w-full sm:w-fit bg-orange-100 text-[#4A2112] px-5 py-3 rounded-xl font-semibold mb-6 hover:bg-orange-200 transition'
            >
              ← Ortga qaytish
            </Link>

            <h1 className='text-2xl sm:text-3xl font-bold text-[#4A2112] mb-6'>
              {editingId !== null
                ? 'Mahsulotni o‘zgartirish'
                : 'Mahsulot qo‘shish'}
            </h1>

            <div className='space-y-5'>

              {/* RASMLAR */}
              <div>

                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel rasmlari ({images.length}/5)
                </label>

                <input
                  type='file'
                  accept='image/*'
                  multiple
                  disabled={images.length >= 5 || isReadingImages}
                  onChange={handleImages}
                  className='block w-full max-w-full min-w-0 border border-orange-200 p-3 rounded-xl text-xs sm:text-base bg-orange-50 disabled:bg-gray-100 disabled:cursor-not-allowed file:mr-2 sm:file:mr-4 file:rounded-lg file:border-0 file:bg-orange-200 file:px-3 file:py-2 file:text-[#4A2112] file:font-semibold'
                />

                <p className='text-xs sm:text-sm text-gray-500 mt-2'>
                  Har bir mebel uchun maksimum 5 ta rasm tanlang.
                </p>

                {isReadingImages && (
                  <p className='text-sm text-orange-800 mt-2'>
                    Rasmlar yuklanmoqda...
                  </p>
                )}

                {images.length >= 5 && (
                  <p className='text-sm text-red-600 mt-2'>
                    5 ta rasm tanlandi. Yana rasm qo‘shish uchun bittasini o‘chiring.
                  </p>
                )}

              </div>

              {/* TANLANGAN RASMLAR */}
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>

                {images.map((image, index) => (

                  <div key={index} className='relative min-w-0'>

                    <img
                      src={image}
                      alt={`Mebel ${index + 1}`}
                      className='w-full h-28 sm:h-36 object-contain bg-gray-100 rounded-xl'
                    />

                    <button
                      type='button'
                      onClick={() =>
                        setImages((prev) =>
                          prev.filter((_, i) => i !== index)
                        )
                      }
                      className='absolute top-1 right-1 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700'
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
                  className='w-full min-w-0 border p-3 sm:p-4 rounded-xl outline-none focus:border-orange-800'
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
                  className='w-full min-w-0 border p-3 sm:p-4 rounded-xl outline-none focus:border-orange-800'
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
                  className='w-full min-w-0 border p-3 sm:p-4 rounded-xl outline-none focus:border-orange-800 resize-y'
                />

              </div>

              {/* SAQLASH */}
              <button
                type='button'
                onClick={addProduct}
                disabled={isReadingImages}
                className='w-full bg-[#542817] text-white py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-[#713921] transition disabled:opacity-50'
              >
                {editingId !== null
                  ? 'Saqlash'
                  : '+ Mahsulot qo‘shish'}
              </button>

              {editingId !== null && (

                <button
                  type='button'
                  onClick={clearForm}
                  className='w-full bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-300 transition'
                >
                  Bekor qilish
                </button>

              )}

            </div>

          </div>

          {/* MAHSULOTLAR RO'YXATI */}
          <div className='w-full bg-white rounded-3xl p-4 sm:p-6 shadow-lg'>

            <h2 className='text-xl sm:text-2xl font-bold text-[#4A2112] mb-5'>
              Mahsulotlar ro‘yxati ({products.length})
            </h2>

            {products.length === 0 ? (

              <p className='text-sm sm:text-base text-gray-500'>
                Hozircha mahsulot yo‘q.
              </p>

            ) : (

              <div className='space-y-4'>

                {products.map((product) => (

                  <div
                    key={product.id}
                    className='border rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4'
                  >

                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className='w-full sm:w-28 h-36 sm:h-28 object-contain bg-gray-100 rounded-xl'
                    />

                    <div className='flex-1 min-w-0'>

                      <h3 className='font-bold text-[#4A2112] text-base sm:text-lg break-words'>
                        {product.name}
                      </h3>

                      <p className='text-orange-700 font-semibold mt-1'>
                        {Number(product.price).toLocaleString('uz-UZ')} so‘m
                      </p>

                      <p className='text-sm text-gray-500 mt-1'>
                        Rasmlar: {product.images?.length || 0}/5
                      </p>

                      <div className='flex flex-col sm:flex-row flex-wrap gap-2 mt-4'>

                        <button
                          type='button'
                          onClick={() => editProduct(product)}
                          className='w-full sm:w-auto bg-blue-600 text-white px-4 py-3 sm:py-2 rounded-lg hover:bg-blue-700 transition'
                        >
                          O‘zgartirish
                        </button>

                        <button
                          type='button'
                          onClick={() => deleteProduct(product.id)}
                          className='w-full sm:w-auto bg-red-600 text-white px-4 py-3 sm:py-2 rounded-lg hover:bg-red-700 transition'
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
