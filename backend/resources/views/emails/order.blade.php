<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Confirmation de Commande</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f7f7f7;
            padding: 20px;
        }
        .container {
            max-width: 600px;
            background-color: #ffffff;
            margin: 0 auto;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        h2 {
            color: #2c3e50;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }
        table, th, td {
            border: 1px solid #ddd;
        }
        th, td {
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #3498db;
            color: white;
        }
        .total {
            font-weight: bold;
        }
    </style>
</head>
<body>
<div class="container">
    <h2>Confirmation de votre commande</h2>

    <p>Bonjour {{ $order['name'] }},</p>
    <p>Merci pour votre commande ! Voici les détails :</p>

    <h3>Informations du client</h3>
    <p>
        Email : {{ $order['email'] }}<br>
        Téléphone : {{ $order['phone'] }}<br>
        Adresse : {{ $order['address'] }}<br>
        Ville : {{ $order['city'] }}<br>
        Méthode de paiement : {{ $order['payment_method'] }}
    </p>

    <h3>Détails des produits</h3>
    <table>
        <thead>
            <tr>
                <th>Produit</th>
                <th>Quantité</th>
                <th>Prix</th>
            </tr>
        </thead>
        <tbody>
            @foreach($order['items'] as $item)
            <tr>
                <td>{{ $item['name'] ?? 'Produit' }}</td>
                <td>{{ $item['quantity'] }}</td>
                <td>{{ number_format($item['price'], 0, ',', ' ') }} FCFA</td>
            </tr>
            @endforeach
            <tr>
                <td colspan="2" class="total">Total</td>
                <td class="total">{{ number_format($order['total'], 0, ',', ' ') }} FCFA</td>
            </tr>
        </tbody>
    </table>

    <p>Nous vous remercions de votre confiance !</p>
    <p>L'équipe E-TLEx Shop</p>
</div>
</body>
</html>