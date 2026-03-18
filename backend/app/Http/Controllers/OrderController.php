<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use App\Mail\OrderPlaced;
use Illuminate\Support\Facades\Mail;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        // 1️⃣ Créer la commande
        $order = Order::create([
            'customer_name' => $request->customer_name,
            'email' => $request->email,
            'phone' => $request->phone,
            'address' => $request->address,
            'city' => $request->city,
            'payment_method' => $request->payment_method,
            'total' => $request->total,
            'status' => 'pending'
        ]);

        // 2️⃣ Créer les items de la commande
        foreach ($request->items as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['id'],
                'quantity' => $item['quantity'],
                'price' => $item['price']
            ]);
        }

        // 3️⃣ Préparer les détails pour le mail
        $orderDetails = [
            'name' => $request->customer_name,
            'email' => $request->email,
            'phone' => $request->phone,
            'address' => $request->address,
            'city' => $request->city,
            'payment_method' => $request->payment_method,
            'total' => $request->total,
            'items' => $request->items
        ];

        // 4️⃣ Retourner la réponse
        return response()->json([
            'message' => 'Commande enregistrée',
            'order_id' => $order->id
        ]);
    }
}