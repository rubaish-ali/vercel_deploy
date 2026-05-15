
import axios from "axios";
import React, { useEffect, useState } from "react";

export default function CreateProduct() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("");

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  // CREATE OR UPDATE
  function submit(e) {
    e.preventDefault();

    if (editId) {

      axios.put("http://localhost:8080/updateProduct/" + editId, {
        title,
        description,
        price,
        category,
        imageUrl
      })
        .then(() => {

          getProducts();

          setTitle("");
          setDescription("");
          setCategory("");
          setImageUrl("");
          setPrice("");
          setEditId(null);

        });

    } else {

      axios.post("http://localhost:8080/createProduct", {
        title,
        description,
        price,
        category,
        imageUrl
      })
        .then(() => {

          getProducts();

          setTitle("");
          setDescription("");
          setCategory("");
          setImageUrl("");
          setPrice("");

        });

    }
  }


  // GET PRODUCTS
  function getProducts() {

    axios.get("http://localhost:8080/getAllProducts")
      .then((res) => {
        setProducts(res.data.data);
      });

  }


  // DELETE
  function deleteProduct(id) {

    axios.delete("http://localhost:8080/deleteProduct/" + id)
      .then(() => {
        getProducts();
      });

  }


  // EDIT
  function editProduct(item) {

    setTitle(item.title);
    setDescription(item.description);
    setPrice(item.price);
    setCategory(item.category);
    setImageUrl(item.imageUrl);

    setEditId(item._id);

  }


  useEffect(() => {
    getProducts();
  }, []);


  return (

    <div className="min-h-screen bg-gray-100 py-10 px-6">


      {/* FORM */}

      <div className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-[#6367FF] mb-6">
          {editId ? "Edit Product" : "Create Product"}
        </h1>

        <form onSubmit={submit} className="space-y-4">

          <input
            type="text"
            placeholder="Title"
            className="w-full border rounded-lg px-4 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="w-full border rounded-lg px-4 py-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            className="w-full border rounded-lg px-4 py-2"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="text"
            placeholder="Category"
            className="w-full border rounded-lg px-4 py-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL"
            className="w-full border rounded-lg px-4 py-2"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-[#6367FF] text-white py-3 rounded-lg"
          >
            {editId ? "Update Product" : "Create Product"}
          </button>

        </form>

      </div>



      {/* PRODUCTS */}

      <div className="max-w-7xl mx-auto mt-16">

        <h2 className="text-2xl font-bold text-center text-[#6367FF] mb-8">
          Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {products.map((item) => {

            return (

              <div
                key={item._id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >

                <img
                  src={item.imageUrl}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">

                  <h2 className="font-bold text-lg">
                    {item.title}
                  </h2>

                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>

                  <p className="text-gray-500 text-sm">
                    {item.category}
                  </p>

                  <p className="text-[#6367FF] font-bold mt-2">
                    ${item.price}
                  </p>

                  <div className="flex gap-2 mt-4">

                    <button
                      onClick={() => editProduct(item)}
                      className="flex-1 bg-[#6367FF] text-white py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(item._id)}
                      className="flex-1 bg-red-500 text-white py-1 rounded"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            )

          })}

        </div>

      </div>

    </div>

  );

}
