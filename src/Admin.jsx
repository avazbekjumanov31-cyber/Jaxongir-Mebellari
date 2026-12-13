
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// ADMIN PAROLI
const ADMIN_PASSWORD = "8806"

function Admin() {

  // Kirish holati — har safar parol so'raladi
  const [password, setPassword] = useState('')
  const [isAllowed, setIsAllowed] = useState(false)

  // Mahsulot ma'lumotlari
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [images, setImages] = useState([])
  const [isReadingImages, setIsReadingImages] = useState(false)

  // Saqlangan mahsulotlar
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('products') || '[]')
    } catch {
      return []
    }
  })

  const [editingId, setEditingId] = useState(null)

  // PAROLNI TEKSHIRISH
  const checkPassword = () => {

    if (password === ADMIN_PASSWORD) {

      setIsAllowed(true)
      setPassword('')

    } else {

      alert("Parol noto'g'ri!")
      setPassword('')

    }

  }

  // RASMNI KICHRAYTIRISH
  const compressImage = (file) => {

    return new Promise((resolve, reject) => {

      const reader = new FileReader()

      reader.onload = (event) => {

        const img = new Image()

        img.onload = () => {

          const canvas = document.createElement('canvas')
          const maxSize = 1000

          let width = img.width
          let height = img.height

          if (width > height && width > maxSize) {
            height = (height * maxSize) / width
            width = maxSize
          } else if (height > maxSize) {
            width = (width * maxSize) / height
            height = maxSize
          }

          canvas.width = width
          canvas.height = height

          const ctx = canvas.getContext('2d')

          if (!ctx) {
            reject(new Error("Canvas ishlamadi"))
            return
          }

          ctx.drawImage(img, 0, 0, width, height)

          const compressedImage = canvas.toDataURL(
            'image/jpeg',
            0.65
          )

          resolve(compressedImage)

        }

        img.onerror = () => {
          reject(new Error("Rasm ochilmadi"))
        }

        img.src = event.target.result

      }

      reader.onerror = () => {
        reject(new Error("Rasm o'qilmadi"))
      }

      reader.readAsDataURL(file)

    })

  }

  // RASMLARNI TANLASH — MAKSIMAL 5 TA
  const handleImages = async (e) => {

    const files = Array.from(e.target.files)

    if (files.length === 0) return

    const remaining = 5 - images.length

    if (remaining <= 0) {

      alert("Maksimum 5 ta rasm qo'shish mumkin!")
      e.target.value = ''
      return

    }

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

    try {

      setIsReadingImages(true)

      const newImages = await Promise.all(
        selectedFiles.map((file) => compressImage(file))
      )

      setImages((prev) => [...prev, ...newImages].slice(0, 5))

    } catch {

      alert("Rasmlarni yuklashda xatolik yuz berdi!")

    } finally {

      setIsReadingImages(false)
      e.target.value = ''

    }

  }

  // MAHSULOTLARNI SAQLASH
  const saveProducts = (updatedProducts) => {

    try {

      localStorage.setItem(
        'products',
        JSON.stringify(updatedProducts)
      )

      setProducts(updatedProducts)

      window.dispatchEvent(new Event('productsUpdated'))

      return true

    } catch {

      alert(
        "Brauzer xotirasi to'ldi! Eski mahsulotlarni tekshiring yoki rasmlarni kichraytiring."
      )

      return false

    }

  }

  // FORMNI TOZALASH
  const clearForm = () => {

    setName('')
    setPrice('')
    setDescription('')
    setImages([])
    setEditingId(null)

  }

  // MAHSULOT QO'SHISH YOKI O'ZGARTIRISH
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

      const saved = saveProducts(updatedProducts)

      if (saved) {

        alert("Mahsulot muvaffaqiyatli o'zgartirildi!")
        clearForm()

      }

    } else {

      const newProduct = {
        id: Date.now(),
        name: name.trim(),
        price: Number(price),
        description,
        images
      }

      const saved = saveProducts([...products, newProduct])

      if (saved) {

        alert("Mahsulot muvaffaqiyatli qo'shildi!")
        clearForm()

      }

    }

  }

  // MAHSULOTNI TAHRIRLASH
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

  // MAHSULOTNI O'CHIRISH
  const deleteProduct = (id) => {

    const confirmDelete = window.confirm(
      "Haqiqatan ham bu mahsulotni o'chirmoqchimisiz?"
    )

    if (!confirmDelete) return

    const updatedProducts = products.filter(
      (product) => product.id !== id
    )

    const saved = saveProducts(updatedProducts)

    if (!saved) return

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

          <div className='text-center mb-5'>
            <div className='text-5xl mb-3'>🔐</div>

            <h1 className='text-2xl sm:text-3xl font-bold text-[#4A2112] mb-3'>
              Admin panel
            </h1>

            <p className='text-sm sm:text-base text-[#65402E]'>
              Davom etish uchun 4 ta raqamli parolni kiriting.
            </p>
          </div>

          <input
            type='password'
            inputMode='numeric'
            maxLength={4}
            value={password}
            onChange={(e) =>
              setPassword(e.target.value.replace(/\D/g, ''))
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter') checkPassword()
            }}
            placeholder='4 xonali parol'
            className='w-full border border-gray-300 p-3 sm:p-4 rounded-xl mb-4 outline-none focus:border-orange-800 text-center text-xl tracking-[8px]'
          />

          <button
            type='button'
            onClick={checkPassword}
            className='w-full bg-[#542817] text-white py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-[#713921] transition'
          >
            Kirish
          </button>

        </div>

      ) : (

        <div className='w-full max-w-3xl mx-auto'>

          {/* MAHSULOT FORMASI */}
          <div className='w-full bg-white rounded-3xl p-4 sm:p-7 shadow-lg mb-8'>

            <div className='flex flex-col sm:flex-row sm:justify-between gap-3 mb-6'>

              <Link
                to='/'
                className='inline-flex items-center justify-center bg-orange-100 text-[#4A2112] px-5 py-3 rounded-xl font-semibold hover:bg-orange-200 transition'
              >
                ← Ortga qaytish
              </Link>

              <button
                type='button'
                onClick={() => {
                  setIsAllowed(false)
                  clearForm()
                }}
                className='bg-red-100 text-red-700 px-5 py-3 rounded-xl font-semibold hover:bg-red-200 transition'
              >
                🔒 Chiqish
              </button>

            </div>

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
                    Rasmlar kichraytirilmoqda...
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
                {isReadingImages
                  ? 'Rasmlar tayyorlanmoqda...'
                  : editingId !== null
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
