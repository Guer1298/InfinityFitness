import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext.jsx'
import Title from './Title.jsx'
import ProductItem from './ProductItem.jsx'

const LatestCollection = () => {

  const { products } = useContext(ShopContext)
  const [latestProducts, setLatestProducts] = useState([])

  useEffect(() => {
    setLatestProducts(products.slice(0, 10))
  }, [products])

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <Title text1="Latest" text2="Collection" />

          <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base text-gray-500 leading-relaxed">
            Discover our newest pieces — thoughtfully designed, beautifully crafted,
            and made to elevate your everyday style.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {latestProducts.map((item) => (
            <div
              key={item.id}
              className="transition-transform duration-300 hover:-translate-y-1"
            >
              <ProductItem
                id={item.id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default LatestCollection