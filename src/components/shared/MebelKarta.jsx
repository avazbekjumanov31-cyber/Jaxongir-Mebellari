import React, { useState } from 'react'

function MebelKarta({ product }) {

  const [activeImage, setActiveImage] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [touchStartX, setTouchStartX] = useState(0)

  const images = product.images || []

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setActiveImage((prev) =>
      (prev - 1 + images.length) % images.length
    )
  }

  return (
    <div className='max-w-sm mx-auto bg-white rounded-[25px] p-5 shadow-lg'>

      <div className='grid grid-cols-[65px_minmax(0,1fr)] gap-3'>

        <div className='flex flex-col gap-3'>
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`aspect-square rounded-xl overflow-hidden border-2 ${
                activeImage === index
                  ? 'border-[#542817]'
                  : 'border-transparent'
              }`}
            >
              <img
                src={image}
                alt={product.name}
                className='w-full h-full object-contain bg-gray-100'
              />
            </button>
          ))}
        </div>

        <div className='relative aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden'>

          {images.length > 0 && (
            <img
              src={images[activeImage]}
              alt={product.name}
              onClick={() => setIsZoomed(true)}
              className='w-full h-full object-contain p-2 cursor-zoom-in'
            />
          )}

          {images.length > 1 && (
            <>
              <button onClick={prevImage} className='absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 shadow text-2xl'>
                ‹
              </button>

              <button onClick={nextImage} className='absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 shadow text-2xl'>
                ›
              </button>
            </>
          )}

        </div>
      </div>

      <h2 className='text-2xl font-bold text-[#4A2112] mt-5'>
        {product.name}
      </h2>

      <p className='text-xl font-bold text-orange-700 mt-3'>
        {Number(product.price).toLocaleString('uz-UZ')} so'm
      </p>

      <div className='mt-5'>
        <h3 className='text-xl font-bold text-[#4A2112]'>
          Ma'lumot
        </h3>

        <div className='text-[#65402E] mt-3 space-y-2'>
          {product.description.split('\n').map((item, index) => (
            <p key={index}>• {item}</p>
          ))}
        </div>
      </div>

      <a
        href="tel:+998990168806"
        className='w-full h-14 bg-[#542817] text-white text-lg rounded-2xl mt-6 hover:bg-[#713921] transition duration-300 flex items-center justify-center'
      >
        Buyurtma berish
      </a>

      {isZoomed && images.length > 0 && (
        <div
          onClick={() => setIsZoomed(false)}
          className='fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-2'
        >

          <button
            onClick={() => setIsZoomed(false)}
            className='absolute top-4 right-5 text-white text-5xl'
          >
            ×
          </button>

          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
              className='absolute left-2 text-white text-4xl z-50'
            >
              ‹
            </button>
          )}

          <img
            src={images[activeImage]}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const difference = touchStartX - e.changedTouches[0].clientX

              if (Math.abs(difference) > 50) {
                difference > 0 ? nextImage() : prevImage()
              }
            }}
            className='max-w-[92vw] max-h-[85dvh] object-contain'
          />

          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
              className='absolute right-2 text-white text-4xl z-50'
            >
              ›
            </button>
          )}

          <div className='absolute bottom-5 text-white bg-white/20 px-4 py-2 rounded-full'>
            {activeImage + 1} / {images.length}
          </div>

        </div>
      )}

    </div>
  )
}

export default MebelKarta