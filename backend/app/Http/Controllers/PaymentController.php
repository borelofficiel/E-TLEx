<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderPlaced;

class PaymentController extends Controller
{
    public function confirmPayment(Request $request)
    {
        $order = Order::find($request->order_id);

        if (!$order) {
            return response()->json([
                "message" => "Commande non trouvée"
            ], 404);
        }

        // enregistrer la méthode de paiement
        $order->payment_method = $request->payment_method;
        $order->phone = $request->phone;
        $order->status = "paid";

        $order->save();

        // préparer les détails du mail
        $orderDetails = [
            'name' => $order->customer_name,
            'email' => $order->email,
            'phone' => $order->phone,
            'address' => $order->address,
            'city' => $order->city,
            'payment_method' => $order->payment_method,
            'total' => $order->total,
            'items' => $order->items
        ];

        // envoyer le mail au client
        Mail::to($order->email)->send(new OrderPlaced($orderDetails));

        // envoyer le mail à toi et ton patron
        Mail::to(['boreltiefoue@gmail.com', 'patron@example.com'])
            ->send(new OrderPlaced($orderDetails));

        return response()->json([
            "message" => "Paiement confirmé et mail envoyé"
        ]);
    }
}