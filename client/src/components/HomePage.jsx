import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const HomePage = () => {

  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("");

  const navigate = useNavigate()

  function getProducts() {
    axios.get("http://localhost:8080/getAllProducts")
      .then((res) => {
        console.log(res.data)
        setProducts(res.data.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  useEffect(() => {
    getProducts()
  }, [])



  function AddtoCart(product) {

    let existingCart = localStorage.getItem("cart")

    let cartArray = existingCart ? JSON.parse(existingCart) : []

    let productData = {
      image: imageUrl,
      title: title,
      description: description,
      category: category,
      price: price
    }

    cartArray.push(productData)

    localStorage.setItem("cart", JSON.stringify(cartArray))

    setCart(cartArray)

    console.log("Cart:", cartArray)

  }
  function ShopNow(item) {
    console.log(item)
    axios.post("http://localhost:8080/checkout", {
      title: item.title,
      description: item.description,
      price: item.price,
      category: item.category,
      imageUrl: item.imageUrl
    })
      .then((res) => {
        console.log(res)
        navigate(res.data.url)
      }).catch((error) => {
        console.log(error)
      })
  }




  return (
    <div className="bg-gray-50 min-h-screen">

      <Header />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 mt-20">
        <div className="flex items-center gap-8">

          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6 text-[#6367FF]">
              Welcome to Zoomify.com!
            </h2>

            <p className="text-lg text-gray-700 mb-8">
              Zoomify is a modern and innovative digital platform designed to bring valuable
              content closer to you. We focus on delivering fresh ideas, trending updates,
              and engaging experiences all in one place.
            </p>
          </div>

        </div>
      </div>


      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {products.map((item) => {

          return (

            <div
              key={item._id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >

              <img
                src={item.imageUrl}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">

                <h2 className="text-lg font-bold mb-1">
                  {item.title}
                </h2>

                <p className="text-gray-600 text-sm mb-2">
                  {item.description}
                </p>

                <p className="text-gray-500 text-sm mb-2">
                  {item.category}
                </p>

                <p className="text-[#6367FF] font-bold text-lg">
                  ${item.price}
                </p>

                <div className="flex gap-2 mt-4">

                  <button className="px-4 py-3 rounded-lg font-semibold text-white bg-[#6367FF] hover:bg-indigo-600 transition" onClick={() => ShopNow(item)}>
                    Shop Now
                  </button>

                  <button
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
                    onClick={() => AddtoCart(item)}
                  >
                    Add To Cart
                  </button>

                </div>

              </div>

            </div>

          )

        })}

      </div>


      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

            <div>
              <h3 className="text-lg font-bold mb-4">About Zoomify</h3>
              <p className="text-gray-400 text-sm">
                Your trusted platform for quality products and seamless shopping experience.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#" className="hover:text-white">Products</a></li>
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <p className="text-gray-400 text-sm">Email: support@zoomify.com</p>
              <p className="text-gray-400 text-sm">Phone: +1 (555) 123-4567</p>
            </div>

          </div>

          <div className="border-t border-gray-700 pt-8">
            <p className="text-center text-gray-400 text-sm">
              © 2024 Zoomify.com. All rights reserved.
            </p>
          </div>

        </div>
      </footer>

    </div>
  )

}
export default HomePage