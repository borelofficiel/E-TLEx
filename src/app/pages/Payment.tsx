import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "../context/CartContext";
import {
  CreditCard,
  Smartphone,
  Truck,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

export function Payment() {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  };

  const shippingCost = getTotalPrice() >= 50000 ? 0 : 2500;
  const totalAmount = getTotalPrice() + shippingCost;

  const paymentMethods = [
    {
      id: "orange-money",
      name: "Orange Money",
      icon: "📱",
      color: "orange",
      description: "Paiement via Orange Money",
    },
    {
      id: "mtn-momo",
      name: "MTN Mobile Money",
      icon: "📱",
      color: "yellow",
      description: "Paiement via MTN MoMo",
    },
    {
      id: "wave",
      name: "Wave",
      icon: "💳",
      color: "blue",
      description: "Paiement via Wave",
    },
    {
      id: "cash-on-delivery",
      name: "Paiement à la livraison",
      icon: "💵",
      color: "green",
      description: "Payez en espèces à la réception",
    },
  ];

  if (items.length === 0 && !orderComplete) {
    navigate("/cart");
    return null;
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!paymentMethod) {
      toast.error("Veuillez sélectionner un mode de paiement");
      return;
    }

    if (
      paymentMethod !== "cash-on-delivery" &&
      mobileNumber.trim() === ""
    ) {
      toast.error("Veuillez entrer votre numéro de téléphone");
      return;
    }

    setIsProcessing(true);

   setTimeout(async () => {

  const orderId = sessionStorage.getItem("orderId");

  try {
  const orderId = sessionStorage.getItem("orderId");

  if (!orderId) {
    toast.error("Impossible de récupérer la commande. Réessayez.");
    setIsProcessing(false);
    return;
  }

  const response = await fetch("http://127.0.0.1:8000/payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      order_id: orderId,
      payment_method: paymentMethod,
      phone: mobileNumber
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    toast.error(data.message || "Erreur lors du paiement");
    setIsProcessing(false);
    return;
  }

  toast.success("Paiement effectué avec succès !");
  setOrderComplete(true);
  clearCart();
} catch (error) {
  console.error(error);
  toast.error("Impossible de confirmer le paiement. Vérifiez le serveur.");
  setIsProcessing(false);
}

  setIsProcessing(false);
  setOrderComplete(true);
  toast.success("Paiement effectué avec succès !");
  clearCart();

}, 2500);
  };

  if (orderComplete) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Commande confirmée !
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Votre commande a été validée avec succès. Vous recevrez un SMS de
              confirmation sous peu.
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Montant total</span>
                <span className="text-2xl font-bold text-red-600">
                  {formatPrice(totalAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Mode de paiement</span>
                <span className="font-semibold text-gray-900">
                  {paymentMethods.find((m) => m.id === paymentMethod)?.name}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => navigate("/")}
                className="w-full px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                Retour à l'accueil
              </button>
              <button
                onClick={() => navigate("/products")}
                className="w-full px-8 py-4 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Continuer les achats
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Paiement</h1>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
            <span>1. Informations</span>
            <span>→</span>
            <span className="text-red-600 font-semibold">2. Paiement</span>
            <span>→</span>
            <span>3. Confirmation</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <form onSubmit={handlePayment}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Methods */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Choisissez votre mode de paiement
                </h2>

                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        paymentMethod === method.id
                          ? "border-red-600 bg-red-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-5 h-5 text-red-600"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <div className="text-3xl">{method.icon}</div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            {method.name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {method.description}
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mobile Money Details */}
              {paymentMethod && paymentMethod !== "cash-on-delivery" && (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-red-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Informations de paiement
                    </h2>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Numéro de téléphone{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
                      placeholder="+225 07 00 00 00 00"
                    />
                    <p className="text-sm text-gray-600 mt-2">
                      Entrez le numéro de téléphone associé à votre compte{" "}
                      {paymentMethods.find((m) => m.id === paymentMethod)?.name}
                    </p>
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="font-semibold text-blue-900 mb-2">
                      Instructions
                    </h3>
                    <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                      <li>Vous recevrez un message sur votre téléphone</li>
                      <li>Entrez votre code PIN pour valider le paiement</li>
                      <li>Attendez la confirmation de la transaction</li>
                    </ol>
                  </div>
                </div>
              )}

              {/* Cash on Delivery Info */}
              {paymentMethod === "cash-on-delivery" && (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Truck className="w-5 h-5 text-green-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Paiement à la livraison
                    </h2>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Vous paierez en espèces lors de la réception de votre
                    commande. Préparez le montant exact si possible.
                  </p>
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Note:</strong> Assurez-vous d'avoir le montant
                      total de <strong>{formatPrice(totalAmount)}</strong> en
                      espèces lors de la livraison.
                    </p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => navigate("/checkout")}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 px-6 py-3 text-gray-700 hover:text-red-600 font-semibold disabled:opacity-50"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Retour
                </button>

                <button
                  type="submit"
                  disabled={isProcessing || !paymentMethod}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Traitement en cours...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Confirmer le paiement
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Récapitulatif
                </h2>

                {/* Totals */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    <span className="font-semibold">
                      {formatPrice(getTotalPrice())}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    <span className="font-semibold">
                      {shippingCost === 0 ? (
                        <span className="text-green-600">Gratuite</span>
                      ) : (
                        formatPrice(shippingCost)
                      )}
                    </span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900">
                        Total à payer
                      </span>
                      <span className="text-2xl font-bold text-red-600">
                        {formatPrice(totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Security Info */}
                <div className="border-t pt-6">
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="w-5 h-5 text-green-600 flex-shrink-0">
                      🔒
                    </div>
                    <p>
                      Paiement 100% sécurisé. Vos informations sont protégées.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
