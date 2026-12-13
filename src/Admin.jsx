
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase, ADMIN_UID } from './supabase'

function Admin() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [images, setImages] = useState([])
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user

      if (user?.id === ADMIN_UID) {
        setSession(data.session)
      } else if (user) {
        supabase.auth.signOut()
      }
    })

    const { data: listener } =
      supabase.auth.onAuthStateChange((event, newSession) => {
        if (newSession?.user?.id === ADMIN_UID) {
          setSession(newSession)
        } else {
          setSession(null)
        }
      })

    return () => listener.subscription.unsubscribe()
  }, [])

  const loadProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      alert('Mahsulotlarni olishda xatolik: ' + error.message)
      return
    }

    setProducts(data || [])
  }

  useEffect(() => {
    if (session) loadProducts()
  }, [session])

  const login = async () => {
    if (!email.trim() || !password) {
      alert('Email va parolni kiriting!')
      return
    }

    setLoading(true)

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      })

    setLoading(false)

    if (error) {
      alert('Kirishda xatolik: ' + error.message)
      return
    }

    if (data.user.id !== ADMIN_UID) {
      await supabase.auth.signOut()
      alert('Bu hisob admin emas!')
      return
    }

    setPassword('')
  }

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
            reject(new Error('Canvas ishlamadi'))
            return
          }

          ctx.drawImage(img, 0, 0, width, height)

          canvas.toBlob(
            (blob) => {
              if (blob) resolve(blob)
              else reject(new Error('Rasm tayyorlanmadi'))
            },
            'image/jpeg',
            0.75
          )
        }

        img.onerror = () => reject(new Error('Rasm ochilmadi'))
        img.src = event.target.result
      }

      reader.onerror = () => reject(new Error('Rasm o‘qilmadi'))
      reader.readAsDataURL(file)
    })
  }

  const handleImages = (e) => {
    const files = Array.from(e.target.files || [])
    const remaining = 5 - images.length

    if (remaining <= 0) {
      alert('Maksimum 5 ta rasm mumkin!')
      e.target.value = ''
      return
    }

    const validFiles = files.filter(file =>
      file.type.startsWith('image/')
    )

    if (validFiles.length !== files.length) {
      alert('Faqat rasm fayllarini tanlang!')
    }

    const selected = validFiles.slice(0, remaining)

    setImages(prev => [
      ...prev,
      ...selected.map(file => ({
        file,
        url: URL.createObjectURL(file)
      }))
    ])

    e.target.value = ''
  }

  const clearForm = () => {
    images.forEach(image => {
      if (image.file) URL.revokeObjectURL(image.url)
    })

    setName('')
    setPrice('')
    setDescription('')
    setImages([])
    setEditingId(null)
  }

  const uploadImages = async () => {
    const urls = []

    for (const image of images) {
      if (!image.file) {
        urls.push(image.url)
        continue
      }

      const blob = await compressImage(image.file)

      const fileName =
        `products/${Date.now()}-${Math.random()
          .toString(36).slice(2)}.jpg`

      const { error } = await supabase.storage
        .from('product-images')
        .upload(fileName, blob, {
          contentType: 'image/jpeg',
          upsert: false
        })

      if (error) throw error

      const { data } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName)

      urls.push(data.publicUrl)
    }

    return urls
  }

  const addProduct = async () => {
    if (!name.trim() || !price || Number(price) <= 0 || images.length === 0) {
      alert('Nom, to‘g‘ri narx va kamida bitta rasm kiriting!')
      return
    }

    if (images.length > 5) {
      alert('Maksimum 5 ta rasm mumkin!')
      return
    }

    setLoading(true)

    try {
      const imageUrls = await uploadImages()

      const productData = {
        name: name.trim(),
        price: Number(price),
        description,
        images: imageUrls
      }

      let result

      if (editingId !== null) {
        result = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingId)
      } else {
        result = await supabase
          .from('products')
          .insert([productData])
      }

      if (result.error) throw result.error

      alert(
        editingId !== null
          ? 'Mahsulot o‘zgartirildi!'
          : 'Yangi mahsulot qo‘shildi!'
      )

      clearForm()
      await loadProducts()
    } catch (error) {
      alert('Xatolik: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const editProduct = (product) => {
    setEditingId(product.id)
    setName(product.name)
    setPrice(String(product.price))
    setDescription(product.description || '')

    setImages(
      (product.images || []).map(url => ({
        url,
        file: null
      }))
    )

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      'Haqiqatan ham mahsulotni o‘chirmoqchimisiz?'
    )

    if (!confirmDelete) return

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) {
      alert('O‘chirishda xatolik: ' + error.message)
      return
    }

    if (editingId === id) clearForm()

    alert('Mahsulot o‘chirildi!')
    loadProducts()
  }

  const logout = async () => {
    clearForm()
    await supabase.auth.signOut()
  }

  return (
    <section className='min-h-screen bg-[#FFF4E9] p-3 sm:p-5'>

      {!session ? (
        <div className='w-full max-w-md mx-auto bg-white rounded-3xl p-5 sm:p-7 shadow-lg mt-8'>

          <Link
            to='/'
            className='inline-flex bg-orange-100 text-[#4A2112] px-5 py-3 rounded-xl font-semibold mb-6'
          >
            ← Ortga qaytish
          </Link>

          <div className='text-center mb-5'>
            <div className='text-5xl mb-3'>🔐</div>
            <h1 className='text-3xl font-bold text-[#4A2112]'>
              Admin panel
            </h1>
            <p className='text-[#65402E] mt-2'>
              Admin hisobingiz orqali kiring.
            </p>
          </div>

          <input
            type='email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder='Admin email'
            className='w-full border p-4 rounded-xl mb-3'
          />

          <input
            type='password'
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') login()
            }}
            placeholder='Admin paroli'
            className='w-full border p-4 rounded-xl mb-4'
          />

          <button
            type='button'
            onClick={login}
            disabled={loading}
            className='w-full bg-[#542817] text-white py-4 rounded-xl font-semibold disabled:opacity-50'
          >
            {loading ? 'Tekshirilmoqda...' : 'Kirish'}
          </button>
        </div>
      ) : (
        <div className='w-full max-w-3xl mx-auto'>

          <div className='bg-white rounded-3xl p-4 sm:p-7 shadow-lg mb-8'>

            <div className='flex flex-col sm:flex-row gap-3 justify-between mb-6'>
              <Link
                to='/'
                className='bg-orange-100 text-[#4A2112] px-5 py-3 rounded-xl font-semibold text-center'
              >
                ← Ortga qaytish
              </Link>

              <button
                type='button'
                onClick={logout}
                className='bg-red-100 text-red-700 px-5 py-3 rounded-xl font-semibold'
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

              <div>
                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel rasmlari ({images.length}/5)
                </label>

                <input
                  type='file'
                  accept='image/*'
                  multiple
                  disabled={images.length >= 5 || loading}
                  onChange={handleImages}
                  className='block w-full border border-orange-200 p-3 rounded-xl bg-orange-50'
                />
                <p className='text-xs text-gray-500 mt-2'>
                  Har bir mebel uchun maksimum 5 ta rasm.
                </p>
              </div>

              <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
                {images.map((image, index) => (
                  <div key={index} className='relative'>
                    <img
                      src={image.url}
                      alt={`Mebel ${index + 1}`}
                      className='w-full h-32 object-contain bg-gray-100 rounded-xl'
                    />

                    <button
                      type='button'
                      onClick={() => {
                        if (image.file) URL.revokeObjectURL(image.url)
                        setImages(prev =>
                          prev.filter((_, i) => i !== index)
                        )
                      }}
                      className='absolute top-1 right-1 bg-red-600 text-white rounded-full w-8 h-8'
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel nomi
                </label>
                <input
                  type='text'
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder='Masalan: Oshxona mebel'
                  className='w-full border p-4 rounded-xl'
                />
              </div>

              <div>
                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Narxi (so‘m)
                </label>
                <input
                  type='number'
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  placeholder='2600000'
                  className='w-full border p-4 rounded-xl'
                />
              </div>

              <div>
                <label className='block font-semibold mb-2 text-[#4A2112]'>
                  Mebel haqida ma'lumot
                </label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder={"Turi: Laminat\nBo'yi: 210 sm\nMateriali: Laminat"}
                  rows={5}
                  className='w-full border p-4 rounded-xl resize-y'
                />
              </div>

              <button
                type='button'
                onClick={addProduct}
                disabled={loading}
                className='w-full bg-[#542817] text-white py-4 rounded-xl font-semibold disabled:opacity-50'
              >
                {loading
                  ? 'Saqlanmoqda...'
                  : editingId !== null
                    ? 'Saqlash'
                    : '+ Mahsulot qo‘shish'}
              </button>

              {editingId !== null && (
                <button
                  type='button'
                  onClick={clearForm}
                  className='w-full bg-gray-200 py-3 rounded-xl'
                >
                  Bekor qilish
                </button>
              )}
            </div>
          </div>

          <div className='bg-white rounded-3xl p-4 sm:p-6 shadow-lg'>
            <h2 className='text-2xl font-bold text-[#4A2112] mb-5'>
              Mahsulotlar ro‘yxati ({products.length})
            </h2>

            {products.length === 0 ? (
              <p className='text-gray-500'>Hozircha mahsulot yo‘q.</p>
            ) : (
              <div className='space-y-4'>
                {products.map(product => (
                  <div
                    key={product.id}
                    className='border rounded-2xl p-4 flex flex-col sm:flex-row gap-4'
                  >
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className='w-full sm:w-28 h-36 sm:h-28 object-contain bg-gray-100 rounded-xl'
                    />

                    <div className='flex-1 min-w-0'>
                      <h3 className='font-bold text-[#4A2112] text-lg'>
                        {product.name}
                      </h3>

                      <p className='text-orange-700 font-semibold mt-1'>
                        {Number(product.price).toLocaleString('uz-UZ')} so‘m
                      </p>

                      <p className='text-sm text-gray-500 mt-1'>
                        Rasmlar: {product.images?.length || 0}/5
                      </p>

                      <div className='flex flex-col sm:flex-row gap-2 mt-4'>
                        <button
                          type='button'
                          onClick={() => editProduct(product)}
                          className='bg-blue-600 text-white px-4 py-3 rounded-lg'
                        >
                          O‘zgartirish
                        </button>

                        <button
                          type='button'
                          onClick={() => deleteProduct(product.id)}
                          className='bg-red-600 text-white px-4 py-3 rounded-lg'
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
