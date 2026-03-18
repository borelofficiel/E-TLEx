import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import { ArrowRight, ArrowLeft, MapPin, User } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Checkout() {

  const navigate = useNavigate();
  const { items, getTotalPrice } = useCart();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    additionalInfo: "",
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  };

  const shippingCost = getTotalPrice() >= 50000 ? 0 : 2500;
  const totalAmount = getTotalPrice() + shippingCost;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /*
  ==========================
  ENVOI DE COMMANDE AU BACKEND
  ==========================
  */

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    const orderData = {
      customer_name: formData.firstName + " " + formData.lastName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      payment_method: "pending",
      total: totalAmount,

      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {

      const response = await fetch("http://127.0.0.1:8000/api/orders", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(orderData)

      });

const data = await response.json();

console.log("Commande envoyée :", data);

// on garde l'id de la commande
sessionStorage.setItem("orderId", data.id);

// sauvegarde infos client
sessionStorage.setItem("checkoutData", JSON.stringify(formData));

navigate("/payment");

    } catch (error) {

      console.error("Erreur lors de la commande :", error);

    }

  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const isFormValid = () => {
    return (
      formData.firstName.trim() !== "" &&
      formData.lastName.trim() !== "" &&
      formData.phone.trim() !== "" &&
      formData.address.trim() !== "" &&
      formData.city.trim() !== ""
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Header */}

      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">

          <h1 className="text-3xl font-bold text-gray-900">
            Validation de commande
          </h1>

          <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
            <span className="text-red-600 font-semibold">1. Informations</span>
            <span>→</span>
            <span>2. Paiement</span>
            <span>→</span>
            <span>3. Confirmation</span>
          </div>

        </div>
      </div>

      <div className="container mx-auto px-4 py-8">

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* FORMULAIRE */}

            <div className="lg:col-span-2 space-y-6">

              <div className="bg-white rounded-xl border border-gray-200 p-6">

                <div className="flex items-center gap-3 mb-6">

                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-red-600" />
                  </div>

                  <h2 className="text-xl font-bold text-gray-900">
                    Informations personnelles
                  </h2>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Prénom"
                    required
                    className="border p-3 rounded"
                  />

                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Nom"
                    required
                    className="border p-3 rounded"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Téléphone"
                    required
                    className="border p-3 rounded"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="border p-3 rounded"
                  />

                </div>

              </div>

              {/* Adresse */}

              <div className="bg-white rounded-xl border border-gray-200 p-6">

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Adresse"
                  required
                  className="border p-3 rounded w-full mb-4"
                />

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Ville"
                  required
                  className="border p-3 rounded w-full"
                />

              </div>

              {/* Navigation */}

              <div className="flex justify-between">

                <button
                  type="button"
                  onClick={() => navigate("/cart")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Retour
                </button>

                <button
                  type="submit"
                  disabled={!isFormValid()}
                  className="bg-red-600 text-white px-8 py-4 rounded-lg"
                >
                  Continuer vers le paiement
                  <ArrowRight className="w-5 h-5 inline ml-2" />
                </button>

              </div>

            </div>

            {/* RÉCAPITULATIF COMMANDE */}

            <div>

              <div className="bg-white rounded-xl border p-6">

                <h2 className="text-xl font-bold mb-4">
                  Récapitulatif
                </h2>

                {items.map((item) => (

                  <div key={item.id} className="flex gap-3 mb-4">

                    <div className="w-16 h-16">

                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />

                    </div>

                    <div>

                      <p className="font-semibold">
                        {item.name}
                      </p>

                      <p>
                        Qté : {item.quantity}
                      </p>

                      <p className="text-red-600 font-bold">
                        {formatPrice(item.price * item.quantity)}
                      </p>

                    </div>

                  </div>

                ))}

                <hr className="my-4"/>

                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>

              </div>

            </div>

          </div>

        </form>

      </div>

    </div>
  );
}